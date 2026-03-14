/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Permite importar módulos pela raiz do projeto (ex: "infra/database.js")
  experimental: {
    externalDir: true,
  },
};

module.exports = nextConfig;
