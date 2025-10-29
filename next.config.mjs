/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Permitir cargar imágenes remotas desde Firebase Storage (remotePatterns recomendado)
    remotePatterns: [
      {
        protocol: "https",
        hostname: "firebasestorage.googleapis.com",
        pathname: "/v0/b/**",
      },
    ],
  },
  // Permitir peticiones desde la IP de desarrollo remota (dev server)
  // Ajusta el puerto si usas otro
  allowedDevOrigins: ["http://192.168.1.99:3000"],
  reactCompiler: true,
};

export default nextConfig;
