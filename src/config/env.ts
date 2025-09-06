export const env = {
  host: process.env.DB_HOST,
  port: +process.env.DB_PORT!,
  username: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,

  jwtSecret: process.env.PLATFORM_JWT_S,
  superAdminKey: process.env.SUPER_ADMIN_KEY,
  ipapiAPIKey: process.env.IPAPI_API_KEY,
};
