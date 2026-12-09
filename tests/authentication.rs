use app::models::User;
use laravel::auth::ResetPasswordEmail;
use laravel::mail;
use laravel::model::create;
use laravel::testing::prelude::*;

#[laravel::test]
async fn guests_can_view_authentication_pages(app: Application) {
    app.get("/login").await.assert_ok();
    app.get("/register").await.assert_ok();
    app.get("/forgot-password").await.assert_ok();
    app.get("/reset-password/sample-token?email=cipher@example.com")
        .await
        .assert_ok();
}

#[laravel::test]
async fn users_can_register_and_are_logged_in(app: Application) -> laravel::Result<()> {
    let response = app
        .post("/register")
        .form([
            ("name", "CipherMain#NA1"),
            ("email", "CipherPro@Example.com"),
            ("password", "C!ph3rDeck#2026Vault"),
            ("password_confirmation", "C!ph3rDeck#2026Vault"),
        ])
        .await;

    response.assert_redirect_to("/").assert_authenticated();

    app.get("/").with_cookies_from(&response).await.assert_inertia().flash(
        "toast",
        json!({
            "type": "success",
            "message": "Vault account created.",
        }),
    );

    app.assert_database_has(
        "users",
        json!({
            "name": "CipherMain#NA1",
            "email": "cipherpro@example.com",
        }),
    )
    .await;

    Ok(())
}

#[laravel::test]
async fn registration_rejects_duplicate_email(app: Application) -> laravel::Result<()> {
    let existing = User::factory().create().await?;

    app.post("/register")
        .form([
            ("name", "DuplicatePlayer"),
            ("email", existing.email.as_str()),
            ("password", "C!ph3rDeck#2026Vault"),
            ("password_confirmation", "C!ph3rDeck#2026Vault"),
        ])
        .await
        .assert_redirect()
        .assert_guest();

    Ok(())
}

#[laravel::test]
async fn users_can_log_in_and_log_out(app: Application) -> laravel::Result<()> {
    let user = create!(User::factory() { password: "master-password-123" }).await?;

    app.post("/login")
        .form([("email", user.email.as_str()), ("password", "wrong-password")])
        .await
        .assert_redirect()
        .assert_guest();

    let login = app
        .post("/login")
        .form([("email", user.email.as_str()), ("password", "master-password-123")])
        .await;

    login.assert_redirect_to("/").assert_authenticated_as(&user);

    app.get("/").with_cookies_from(&login).await.assert_inertia().flash(
        "toast",
        json!({
            "type": "success",
            "message": "Signed in to your vault.",
        }),
    );

    let logout = app.post("/logout").with_cookies_from(&login).await;
    logout.assert_redirect_to("/").assert_guest();

    app.get("/").with_cookies_from(&logout).await.assert_inertia().flash(
        "toast",
        json!({
            "type": "success",
            "message": "Vault locked. Signed out safely.",
        }),
    );

    Ok(())
}

#[laravel::test]
async fn login_is_rate_limited_after_five_failed_attempts(app: Application) -> laravel::Result<()> {
    let user = create!(User::factory() { password: "master-password-123" }).await?;

    for _ in 0..5 {
        app.post("/login")
            .form([("email", user.email.as_str()), ("password", "wrong-password")])
            .await
            .assert_redirect();
    }

    app.post("/login")
        .form([("email", user.email.as_str()), ("password", "wrong-password")])
        .await
        .assert_status(429);

    Ok(())
}

#[laravel::test]
async fn users_can_reset_their_master_password(app: Application) -> laravel::Result<()> {
    let mail = mail::fake();
    let user = create!(User::factory() { password: "old-master-password" }).await?;

    app.post("/forgot-password")
        .form([("email", user.email.as_str())])
        .await
        .assert_redirect();

    let emails = mail.queued::<ResetPasswordEmail>();
    assert_eq!(emails.len(), 1);
    let token = emails[0].mailable().token.clone();

    app.post("/reset-password")
        .form([
            ("token", token.as_str()),
            ("email", user.email.as_str()),
            ("password", "NewMasterKey#2026!"),
            ("password_confirmation", "NewMasterKey#2026!"),
        ])
        .await
        .assert_redirect_to("/login");

    app.post("/login")
        .form([("email", user.email.as_str()), ("password", "NewMasterKey#2026!")])
        .await
        .assert_redirect_to("/")
        .assert_authenticated_as(&user);

    Ok(())
}
