use laravel::inertia;
use serde::Serialize;

#[derive(Serialize)]
struct Toast<'a> {
    #[serde(rename = "type")]
    kind: &'static str,
    message: &'a str,
}

pub fn success(message: &str) -> laravel::Result<()> {
    inertia::flash(
        "toast",
        Toast {
            kind: "success",
            message,
        },
    )
}

pub fn error(message: &str) -> laravel::Result<()> {
    inertia::flash("toast", Toast { kind: "error", message })
}
