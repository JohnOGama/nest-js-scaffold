import { betterAuth } from "better-auth";
import { openAPI } from "better-auth/plugins";
import { drizzleAdapter } from "better-auth/adapters/drizzle";

export default function auth(db) {
  const secret = process.env.BETTER_AUTH_SECRET;
  const prefix = process.env.BETTER_AUTH_COOKIE_PREFIX;
  const trustedOrigins = process.env.BETTER_AUTH_URL?.split(",");

  console.log(prefix, trustedOrigins, secret);

  const auth = betterAuth({
    database: drizzleAdapter(db, {
      provider: "pg",
    }),
    secret: secret,
    trustedOrigins: trustedOrigins,
    emailAndPassword: {
      enabled: true,
      autoSignIn: false,
    },
    plugins: [openAPI()],
    advanced: {
      cookiePrefix: prefix,
      defaultCookieAttributes: {
        path: "/",
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
      },
    },
  });

  return auth;
}
