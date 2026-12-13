const ADMIN_ORIGIN = "https://porpamuscleworld.com.np";

// Escape "<" so the value can never close the inline <script> tag.
const safe = (v) => JSON.stringify(v).replace(/</g, "\\u003c");

export default async function handler(req, res) {
  const { code, state } = req.query;
  const saved = (req.headers.cookie || "")
    .split("; ")
    .find((c) => c.startsWith("oauth_state="))
    ?.split("=")[1];

  if (!code || !saved || saved !== state) {
    return res.status(400).send("Invalid login state. Please try again.");
  }

  const r = await fetch("https://github.com/login/oauth/access_token", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      client_id: process.env.GITHUB_CLIENT_ID,
      client_secret: process.env.GITHUB_CLIENT_SECRET,
      code,
    }),
  });
  const data = await r.json();

  const ok = Boolean(data.access_token);
  const payload = ok
    ? { token: data.access_token, provider: "github" }
    : { error: data.error || "oauth_error" };
  const message = `authorization:github:${ok ? "success" : "error"}:${JSON.stringify(payload)}`;

  res.setHeader(
    "Set-Cookie",
    "oauth_state=; HttpOnly; Secure; SameSite=Lax; Path=/api; Max-Age=0"
  );
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.send(`<!doctype html><meta charset="utf-8"><script>
    (function () {
      var ADMIN_ORIGIN = ${safe(ADMIN_ORIGIN)};
      var MESSAGE = ${safe(message)};
      function receive(e) {
        if (e.origin !== ADMIN_ORIGIN || e.source !== window.opener) return;
        window.removeEventListener("message", receive, false);
        e.source.postMessage(MESSAGE, ADMIN_ORIGIN);
      }
      window.addEventListener("message", receive, false);
      if (window.opener) window.opener.postMessage("authorizing:github", ADMIN_ORIGIN);
    })();
  </script>`);
}
