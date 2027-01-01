const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl = process.env.SITE_URL ?? (vercelHost ? `https://${vercelHost}` : "http://localhost:3000");
