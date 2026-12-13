import crypto from "node:crypto";

export default function handler(req, res) {
  const clientId = process.env.GITHUB_CLIENT_ID;
  if (!clientId) return res.status(500).send("GitHub OAuth is not configured.");

  const state = crypto.randomBytes(16).toString("hex");
  res.setHeader(
    "Set-Cookie",
    `oauth_state=${state}; HttpOnly; Secure; SameSite=Lax; Path=/api; Max-Age=600`
  );
  const params = new URLSearchParams({ client_id: clientId, scope: "repo,user", state });
  res.redirect(302, `https://github.com/login/oauth/authorize?${params}`);
}
