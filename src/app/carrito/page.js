"use client";
import { useCart } from "@/context/CartContext";
import CarritoItem from "@/components/carrito/CarritoItem";
import ResumenCompra from "@/components/carrito/ResumenCompra";
import Link from "next/link";
import { ShoppingBag, ArrowLeft } from "lucide-react";

export default function CarritoPage() {
  const { items, getTotalItems, getTotalPrice } = useCart();

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-300 px-4">
        <div className="max-w-md w-full text-center">
          <ShoppingBag className="mx-auto text-gray-300 mb-6" size={80} />

          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Tu carrito está vacío
          </h2>

          <p className="text-gray-600 mb-8">
            Agrega productos a tu carrito para continuar con tu compra
          </p>

          <Link
            href="/productos"
            className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            <ArrowLeft size={20} />
            Ver Productos
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-300 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Carrito de Compras
          </h1>
          <p className="text-gray-600 mt-2">
            {getTotalItems()} {getTotalItems() === 1 ? "producto" : "productos"}{" "}
            en tu carrito
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Lista de productos */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <CarritoItem key={item.cartId} item={item} />
            ))}
          </div>

          {/* Resumen de compra */}
          <div className="lg:col-span-1">
            <ResumenCompra />
          </div>
        </div>
      </div>
    </div>
  );
}
