"use client";
import { useCart } from "@/context/CartContext";
import Image from "next/image";

export default function ResumenOrden() {
  const { items, getTotalPrice, getTotalItems } = useCart();

  const subtotal = getTotalPrice();
  const envio = subtotal > 50000 ? 0 : 5000;
  const total = subtotal + envio;

  return (
    <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
      <h2 className="text-xl font-bold text-gray-900 mb-6">
        Resumen del Pedido
      </h2>

      {/* Lista de productos */}
      <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
        {items.map((item) => (
          <div key={item.cartId} className="flex gap-3 pb-4 border-b">
            <div className="relative w-16 h-16 shrink-0 rounded-lg overflow-hidden bg-gray-300">
              <Image
                src={item.imagen || "/placeholder-product.jpg"}
                alt={item.nombre}
                fill
                className="object-cover"
                sizes="64px"
              />
            </div>

            <div className="flex-1">
              <h3 className="font-medium text-gray-900 text-sm mb-1">
                {item.nombre}
              </h3>
              {item.variantes && (
                <p className="text-xs text-gray-500 mb-1">
                  {item.variantes.talla && `Talla: ${item.variantes.talla}`}
                  {item.variantes.talla && item.variantes.color && " | "}
                  {item.variantes.color && `Color: ${item.variantes.color}`}
                </p>
              )}
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">
                  Cantidad: {item.cantidad}
                </span>
                <span className="font-semibold text-gray-900">
                  ${(item.precio * item.cantidad).toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Desglose de precios */}
      <div className="space-y-3 mb-6 pb-6 border-b">
        <div className="flex justify-between text-gray-600">
          <span>Subtotal ({getTotalItems()} productos)</span>
          <span className="font-medium">${subtotal.toLocaleString()}</span>
        </div>

        <div className="flex justify-between text-gray-600">
          <span>Envío</span>
          <span className="font-medium">
            {envio === 0 ? (
              <span className="text-green-600">¡Gratis!</span>
            ) : (
              `${envio.toLocaleString()}`
            )}
          </span>
        </div>

        {subtotal < 50000 && subtotal > 0 && (
          <p className="text-xs text-gray-500 italic">
            Compra ${(50000 - subtotal).toLocaleString()} más para envío gratis
          </p>
        )}
      </div>

      {/* Total */}
      <div className="flex justify-between items-center">
        <span className="text-xl font-bold text-gray-900">Total</span>
        <span className="text-3xl font-bold text-green-600">
          ${total.toLocaleString()}
        </span>
      </div>
    </div>
  );
}
