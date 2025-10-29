import Link from "next/link";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-300 px-4">
      <div className="max-w-md w-full text-center">
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-gray-300">404</h1>
        </div>

        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          Página no encontrada
        </h2>

        <p className="text-gray-600 mb-8">
          Lo sentimos, la página que buscas no existe.
        </p>

        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
        >
          <Home size={20} />
          Volver al Inicio
        </Link>
      </div>
    </div>
  );
}
