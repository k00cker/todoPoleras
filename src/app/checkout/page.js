"use client";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";
import FormularioCheckout from "@/components/checkout/FormularioCheckout";
import ResumenOrden from "@/components/checkout/ResumenOrden";
import { addOrden } from "@/lib/firebase/firestore";
import { updateStockProducto } from "@/lib/firebase/firestore";
import toast from "react-hot-toast";

export default function CheckoutPage() {
  const { items, getTotalPrice, clearCart } = useCart();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  if (items.length === 0) {
    router.push("/carrito");
    return null;
  }

  const handleSubmitOrder = async (datosCliente) => {
    setLoading(true);

    try {
      // Crear la orden
      const orden = {
        cliente: datosCliente,
        productos: items.map((item) => ({
          productoId: item.id,
          nombre: item.nombre,
          precio: item.precio,
          cantidad: item.cantidad,
          variantes: item.variantes,
          subtotal: item.precio * item.cantidad,
        })),
        total: getTotalPrice(),
        estado: "pendiente",
        fecha: new Date().toISOString(),
      };

      // Guardar orden en Firebase
      const ordenRef = await addOrden(orden);

      // Actualizar stock de productos
      for (const item of items) {
        await updateStockProducto(item.id, item.cantidad);
      }

      // Limpiar carrito
      clearCart();

      // Mostrar éxito
      toast.success("¡Orden creada exitosamente!");

      // Redirigir a página de confirmación
      router.push(`/orden-confirmada/${ordenRef.id}`);
    } catch (error) {
      console.error("Error al crear orden:", error);
      toast.error("Error al procesar la orden. Por favor intenta nuevamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-300 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          Finalizar Compra
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Formulario */}
          <div className="lg:col-span-2">
            <FormularioCheckout
              onSubmit={handleSubmitOrder}
              loading={loading}
            />
          </div>

          {/* Resumen */}
          <div className="lg:col-span-1">
            <ResumenOrden />
          </div>
        </div>
      </div>
    </div>
  );
}
