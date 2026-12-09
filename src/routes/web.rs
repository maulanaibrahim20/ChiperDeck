use laravel::auth::{Authenticate, RedirectIfAuthenticated};
use laravel::prelude::*;

use crate::http::handlers::authentication::{password_resets, registrations, sessions};
use crate::http::handlers::welcome;

pub fn routes(route: &mut Router) {
    route.get("/", welcome::show);

    route.middleware(RedirectIfAuthenticated).group(|route| {
        route.get("/login", sessions::create);
        route.post("/login", sessions::store);
        route.get("/register", registrations::create);
        route.post("/register", registrations::store);
        route.get("/forgot-password", password_resets::create);
        route.post("/forgot-password", password_resets::store);
        route.get("/reset-password/{token}", password_resets::edit);
        route.post("/reset-password", password_resets::update);
    });

    route.middleware(Authenticate).group(|route| {
        route.post("/logout", sessions::destroy);
    });

    route.fallback(async || laravel::abort(404));
}
