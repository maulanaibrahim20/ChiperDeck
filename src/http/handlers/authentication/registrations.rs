use laravel::auth::Auth;
use laravel::db;
use laravel::hash::Password;
use laravel::inertia::{self, Page};
use laravel::model::create;
use laravel::prelude::*;
use laravel::rate_limit::{self, Limit};

use crate::http::toast;
use crate::models::User;

pub async fn create() -> Page {
    inertia::render("authentication/Register", ())
}

pub async fn store(auth: Auth<User>, request: Request) -> laravel::Result<Redirect> {
    #[laravel::input]
    #[validate(anyone)]
    struct Input {
        #[validate(required, max_length(255))]
        name: String,
        #[transform(lowercase)]
        #[validate(required, email, unique(User::email))]
        email: String,
        #[validate(required, password, confirmed)]
        password: Password,
    }

    let form: Input = request.validate().await?;

    let limit = Limit::per_minute(5);
    let key = format!("register:{}", request.ip());

    rate_limit::check(&key, limit).await??;
    rate_limit::hit(&key, limit).await?;

    let result = db::transaction(async |_| {
        create!(User {
            name: &form.name,
            email: &form.email,
            password: &form.password,
        })
        .await
    })
    .await;

    match result {
        Ok(user) => {
            auth.login(&user).await?;
            toast::success("Vault account created.")?;
            Ok(Redirect::to("/"))
        }
        Err(error) => {
            tracing::error!(?error, "Failed to create user account");
            toast::error("Failed to create account.")?;
            Ok(Redirect::back())
        }
    }
}
