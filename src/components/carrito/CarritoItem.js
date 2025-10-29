"use client";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { Trash2, Plus, Minus } from "lucide-react";
import toast from "react-hot-toast";

export default function CarritoItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart();

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity < 1) return;
    if (newQuantity > item.stock) {
      toast.error(`Stock disponible: ${item.stock}`);
      return;
    }
    updateQuantity(item.cartId, newQuantity);
  };

  const handleRemove = () => {
    removeFromCart(item.cartId);
    toast.success("Producto eliminado del carrito");
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 hover:shadow-lg transition-shadow">
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Imagen */}
        <div className="relative w-full sm:w-32 h-32 shrink-0 rounded-lg overflow-hidden bg-gray-400">
          <Image
            src={item.imagen || "/placeholder-product.jpg"}
            alt={item.nombre}
            fill
            className="object-cover"
            sizes="128px"
          />
        </div>

        {/* Información del producto */}
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              {item.nombre}
            </h3>

            {/* Variantes */}
            {item.variantes && (
              <div className="flex flex-wrap gap-2 mb-2">
                {item.variantes.talla && (
                  <span className="text-sm bg-gray-400 px-3 py-1 rounded-full">
                    Talla: {item.variantes.talla}
                  </span>
                )}
                {item.variantes.color && (
                  <span className="text-sm bg-gray-400 px-3 py-1 rounded-full capitalize">
                    Color: {item.variantes.color}
                  </span>
                )}
              </div>
            )}

            <p className="text-2xl font-bold text-green-600">
              ${item.precio?.toLocaleString()}
            </p>
          </div>

          {/* Controles */}
          <div className="flex items-center justify-between mt-4">
            {/* Selector de cantidad */}
            <div className="flex items-center gap-2 border-2 border-gray-200 rounded-lg">
              <button
                onClick={() => handleQuantityChange(item.cantidad - 1)}
                disabled={item.cantidad <= 1}
                className="p-2 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Minus size={16} />
              </button>

              <span className="px-4 font-semibold min-w-8 text-center">
                {item.cantidad}
              </span>

              <button
                onClick={() => handleQuantityChange(item.cantidad + 1)}
                disabled={item.cantidad >= item.stock}
                className="p-2 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Plus size={16} />
              </button>
            </div>

            {/* Botón eliminar */}
            <button
              onClick={handleRemove}
              className="text-red-600 hover:text-red-700 p-2 hover:bg-red-50 rounded-lg transition-colors"
              title="Eliminar producto"
            >
              <Trash2 size={20} />
            </button>
          </div>
        </div>

        {/* Subtotal (visible en desktop) */}
        <div className="hidden sm:flex flex-col items-end justify-between">
          <div className="text-right">
            <p className="text-sm text-gray-500 mb-1">Subtotal</p>
            <p className="text-2xl font-bold text-gray-900">
              ${(item.precio * item.cantidad).toLocaleString()}
            </p>
          </div>
        </div>
      </div>

      {/* Subtotal mobile */}
      <div className="sm:hidden mt-4 pt-4 border-t flex justify-between items-center">
        <span className="text-gray-600">Subtotal:</span>
        <span className="text-xl font-bold text-gray-900">
          ${(item.precio * item.cantidad).toLocaleString()}
        </span>
      </div>
    </div>
  );
}
