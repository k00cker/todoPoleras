"use client";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";
import { ShoppingCart } from "lucide-react";

export default function ResumenCompra() {
  const { getTotalPrice, getTotalItems } = useCart();
  const [codigoDescuento, setCodigoDescuento] = useState("");
  const [descuentoAplicado, setDescuentoAplicado] = useState(0);
  const router = useRouter();

  const subtotal = getTotalPrice();
  const descuento = (subtotal * descuentoAplicado) / 100;
  const envio = subtotal > 50000 ? 0 : 5000; // Envío gratis sobre $50.000
  const total = subtotal - descuento + envio;

  const aplicarDescuento = () => {
    // Códigos de ejemplo
    const codigos = {
      PRIMERACOMPRA: 10,
      VERANO2024: 15,
      DESCUENTO20: 20,
    };

    const descuento = codigos[codigoDescuento.toUpperCase()];
    if (descuento) {
      setDescuentoAplicado(descuento);
    }
  };

  const handleCheckout = () => {
    router.push("/checkout");
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
      <h2 className="text-xl font-bold text-gray-900 mb-6">
        Resumen de Compra
      </h2>

      {/* Código de descuento */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Código de descuento
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            value={codigoDescuento}
            onChange={(e) => setCodigoDescuento(e.target.value)}
            placeholder="Ingresa tu código"
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
          <button
            onClick={aplicarDescuento}
            className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 font-medium transition-colors"
          >
            Aplicar
          </button>
        </div>
        {descuentoAplicado > 0 && (
          <p className="text-green-600 text-sm mt-2">
            ✓ Descuento del {descuentoAplicado}% aplicado
          </p>
        )}
      </div>

      {/* Desglose de precios */}
      <div className="space-y-3 mb-6 pb-6 border-b">
        <div className="flex justify-between text-gray-600">
          <span>Subtotal ({getTotalItems()} productos)</span>
          <span className="font-medium">${subtotal.toLocaleString()}</span>
        </div>

        {descuentoAplicado > 0 && (
          <div className="flex justify-between text-green-600">
            <span>Descuento ({descuentoAplicado}%)</span>
            <span className="font-medium">-${descuento.toLocaleString()}</span>
          </div>
        )}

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
      <div className="flex justify-between items-center mb-6">
        <span className="text-xl font-bold text-gray-900">Total</span>
        <span className="text-3xl font-bold text-green-600">
          ${total.toLocaleString()}
        </span>
      </div>

      {/* Botón de checkout */}
      <button
        onClick={handleCheckout}
        className="w-full bg-blue-600 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
      >
        <ShoppingCart size={24} />
        Proceder al Pago
      </button>

      {/* Información adicional */}
      <div className="mt-6 space-y-2 text-sm text-gray-600">
        <p className="flex items-start gap-2">
          <span>✓</span>
          <span>Pago seguro y encriptado</span>
        </p>
        <p className="flex items-start gap-2">
          <span>✓</span>
          <span>Devoluciones gratis en 30 días</span>
        </p>
        <p className="flex items-start gap-2">
          <span>✓</span>
          <span>Garantía de satisfacción</span>
        </p>
      </div>
    </div>
  );
}
