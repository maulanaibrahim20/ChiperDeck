use laravel::auth::Passwords;
use laravel::hash::Password;
use laravel::inertia::{self, Page, props};
use laravel::prelude::*;
use laravel::rate_limit::{self, Limit};

use crate::http::handlers::authentication::sessions;
use crate::http::toast;
use crate::models::User;

#[laravel::query]
pub struct ResetLink {
    #[default]
    pub email: String,
}

pub async fn create() -> Page {
    inertia::render("authentication/ForgotPassword", ())
}

pub async fn store(passwords: Passwords<User>, request: Request) -> laravel::Result<Redirect> {
    #[laravel::input]
    #[validate(anyone)]
    struct Input {
        #[transform(lowercase)]
        #[validate(required, email)]
        email: String,
    }

    let form: Input = request.validate().await?;

    let limit = Limit::per_minute(5);
    let key = format!("forgot-password:{}", request.ip());

    rate_limit::check(&key, limit).await??;
    rate_limit::hit(&key, limit).await?;

    match passwords.send_reset_link(&form.email).await {
        Ok(()) => {
            let message = "If that email has an account, we've sent it an encrypted recovery link.";
            toast::success(message)?;
            Ok(Redirect::back().with("status", message))
        }
        Err(error) => {
            tracing::error!(?error, "Failed to send password reset link");
            toast::error("Failed to send recovery link.")?;
            Ok(Redirect::back())
        }
    }
}

#[laravel::auth::page(reset_password)]
pub async fn edit(Params(token): Params<String>, Query(ResetLink { email }): Query<ResetLink>) -> Page {
    inertia::render("authentication/ResetPassword", props! { token, email })
}

pub async fn update(passwords: Passwords<User>, request: Request) -> laravel::Result<Redirect> {
    #[laravel::input]
    #[validate(anyone)]
    struct Input {
        #[validate(required)]
        token: String,
        #[transform(lowercase)]
        #[validate(required, email)]
        email: String,
        #[validate(required, password, confirmed)]
        password: Password,
    }

    let form: Input = request.validate().await?;

    let limit = Limit::per_minute(5);
    let key = format!("reset-password:{}|{}", form.email, request.ip());

    rate_limit::check(&key, limit).await??;

    if let Err(error) = passwords.reset(&form.email, &form.token, &form.password).await {
        rate_limit::hit(&key, limit).await?;
        return Err(error);
    }

    rate_limit::clear(&key).await?;
    let message = "Your master password has been updated.";
    toast::success(message)?;

    Ok(redirect!(sessions::create).with("status", message))
}
