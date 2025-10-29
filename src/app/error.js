"use client";
import { useEffect } from "react";
import { AlertCircle } from "lucide-react";

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-300 px-4">
      <div className="max-w-md w-full text-center">
        <AlertCircle className="mx-auto text-red-500 mb-4" size={64} />

        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          Algo salió mal
        </h2>

        <p className="text-gray-600 mb-8">
          Ha ocurrido un error inesperado. Por favor, intenta nuevamente.
        </p>

        <button
          onClick={reset}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
        >
          Intentar nuevamente
        </button>
      </div>
    </div>
  );
}
