use laravel::auth::Auth;
use laravel::hash::Password;
use laravel::inertia::{self, Inertia, Page};
use laravel::prelude::*;
use laravel::rate_limit::{self, Limit};

use crate::http::handlers::welcome;
use crate::http::toast;
use crate::models::User;

#[laravel::auth::page(login)]
pub async fn create() -> Page {
    inertia::render("authentication/Login", ())
}

pub async fn store(auth: Auth<User>, request: Request) -> laravel::Result<Redirect> {
    #[laravel::input]
    #[validate(anyone)]
    struct Input {
        #[transform(lowercase)]
        #[validate(required, email)]
        email: String,
        #[validate(required)]
        password: Password,
        #[serde(default)]
        remember: bool,
    }

    let form: Input = request.validate().await?;

    let limit = Limit::per_minute(5);
    let key = format!("login:{}|{}", form.email, request.ip());

    rate_limit::check(&key, limit).await??;

    if let Err(error) = auth.attempt(&form.email, &form.password).remember(form.remember).await {
        rate_limit::hit(&key, limit).await?;
        return Err(error);
    }

    rate_limit::clear(&key).await?;
    toast::success("Signed in to your vault.")?;

    Ok(Redirect::intended(welcome::show, ()))
}

pub async fn destroy(auth: Auth<User>, inertia: Inertia) -> laravel::Result<Redirect> {
    match auth.logout().await {
        Ok(()) => {
            inertia.clear_history();
            toast::success("Vault locked. Signed out safely.")?;
            Ok(Redirect::to("/"))
        }
        Err(error) => {
            tracing::error!(?error, "Failed to log out user");
            toast::error("Failed to sign out.")?;
            Ok(Redirect::back())
        }
    }
}
