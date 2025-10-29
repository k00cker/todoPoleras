"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { addProducto } from "@/lib/firebase/firestore";
import ProductoForm from "@/components/admin/ProductoForm";
import toast from "react-hot-toast";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NuevoProductoPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (productoData) => {
    setLoading(true);

    try {
      await addProducto(productoData);
      toast.success("Producto creado exitosamente");
      router.push("/admin/productos");
    } catch (error) {
      console.error("Error al crear producto:", error);
      toast.error("Error al crear el producto");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-300 py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-6">
          <Link
            href="/admin/productos"
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-4"
          >
            <ArrowLeft size={20} />
            Volver a productos
          </Link>

          <h1 className="text-3xl font-bold text-gray-900">
            Crear Nuevo Producto
          </h1>
        </div>

        {/* Formulario */}
        <ProductoForm onSubmit={handleSubmit} loading={loading} />
      </div>
    </div>
  );
}
