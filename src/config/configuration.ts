export default () => ({
  app: {
    name: process.env.APP_NAME || "NestJS Application",
    env: process.env.NODE_ENV || "development",
    port: parseInt(process.env.PORT || "3000", 10),
    trustedOrigins: process.env.TRUSTED_ORIGINS?.split(",") || [],
  },
  better_auth: {
    url: process.env.BETTER_AUTH_URL,
    secret: process.env.BETTER_AUTH_SECRET,
    prefix: process.env.BETTER_AUTH_COOKIE_PREFIX,
  },
  database: {
    url: process.env.DATABASE_URL,
  },
});
