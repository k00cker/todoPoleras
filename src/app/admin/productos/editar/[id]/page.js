"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { getProducto, updateProducto } from "@/lib/firebase/firestore";
import ProductoForm from "@/components/admin/ProductoForm";
import toast from "react-hot-toast";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function EditarProductoPage({ params }) {
  const router = useRouter();
  const [producto, setProducto] = useState(null);
  const [loading, setLoading] = useState(false);
  const [loadingData, setLoadingData] = useState(true);

  useEffect(() => {
    fetchProducto();
  }, [params.id]);

  const fetchProducto = async () => {
    try {
      const productoData = await getProducto(params.id);
      if (!productoData) {
        toast.error("Producto no encontrado");
        router.push("/admin/productos");
        return;
      }
      setProducto(productoData);
    } catch (error) {
      console.error("Error al cargar producto:", error);
      toast.error("Error al cargar el producto");
      router.push("/admin/productos");
    } finally {
      setLoadingData(false);
    }
  };

  const handleSubmit = async (productoData) => {
    setLoading(true);

    try {
      await updateProducto(params.id, productoData);
      toast.success("Producto actualizado exitosamente");
      router.push("/admin/productos");
    } catch (error) {
      console.error("Error al actualizar producto:", error);
      toast.error("Error al actualizar el producto");
    } finally {
      setLoading(false);
    }
  };

  if (loadingData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando producto...</p>
        </div>
      </div>
    );
  }

  if (!producto) return null;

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

          <h1 className="text-3xl font-bold text-gray-900">Editar Producto</h1>
          <p className="text-gray-600 mt-1">{producto.nombre}</p>
        </div>

        {/* Formulario */}
        <ProductoForm
          productoInicial={producto}
          onSubmit={handleSubmit}
          loading={loading}
        />
      </div>
    </div>
  );
}
