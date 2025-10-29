"use client";
import Link from "next/link";
import { CheckCircle, Package, MapPin, CreditCard, Home } from "lucide-react";

export default function OrdenConfirmada({ orden }) {
  const formatFecha = (fecha) => {
    return new Date(fecha).toLocaleDateString("es-ES", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="min-h-screen bg-gray-300 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Mensaje de éxito */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8 text-center">
          <CheckCircle className="mx-auto text-green-500 mb-4" size={80} />

          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            ¡Pedido Confirmado!
          </h1>

          <p className="text-gray-600 mb-4">
            Gracias por tu compra. Tu pedido ha sido recibido y está siendo
            procesado.
          </p>

          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-lg">
            <span className="font-semibold">Número de Orden:</span>
            <span className="font-mono">{orden.id}</span>
          </div>
        </div>

        {/* Información del Cliente */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <MapPin size={24} />
            Información de Envío
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600 mb-1">Nombre Completo</p>
              <p className="font-medium">
                {orden.cliente.nombre} {orden.cliente.apellido}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-600 mb-1">Email</p>
              <p className="font-medium">{orden.cliente.email}</p>
            </div>

            <div>
              <p className="text-sm text-gray-600 mb-1">Teléfono</p>
              <p className="font-medium">{orden.cliente.telefono}</p>
            </div>

            <div>
              <p className="text-sm text-gray-600 mb-1">Dirección</p>
              <p className="font-medium">{orden.cliente.direccion}</p>
            </div>

            <div>
              <p className="text-sm text-gray-600 mb-1">Ciudad</p>
              <p className="font-medium">
                {orden.cliente.ciudad}, {orden.cliente.region}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-600 mb-1">Código Postal</p>
              <p className="font-medium">{orden.cliente.codigoPostal}</p>
            </div>
          </div>
        </div>

        {/* Productos */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Package size={24} />
            Productos
          </h2>

          <div className="space-y-4">
            {orden.productos.map((producto, index) => (
              <div
                key={index}
                className="flex justify-between items-center pb-4 border-b last:border-0"
              >
                <div>
                  <h3 className="font-medium text-gray-900">
                    {producto.nombre}
                  </h3>
                  {producto.variantes && (
                    <p className="text-sm text-gray-600">
                      {producto.variantes.talla &&
                        `Talla: ${producto.variantes.talla}`}
                      {producto.variantes.talla &&
                        producto.variantes.color &&
                        " | "}
                      {producto.variantes.color &&
                        `Color: ${producto.variantes.color}`}
                    </p>
                  )}
                  <p className="text-sm text-gray-600">
                    Cantidad: {producto.cantidad}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">
                    ${producto.subtotal.toLocaleString()}
                  </p>
                  <p className="text-sm text-gray-600">
                    ${producto.precio.toLocaleString()} c/u
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-6 border-t">
            <div className="flex justify-between items-center">
              <span className="text-xl font-bold text-gray-900">Total</span>
              <span className="text-3xl font-bold text-green-600">
                ${orden.total.toLocaleString()}
              </span>
            </div>
          </div>
        </div>

        {/* Método de Pago */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <CreditCard size={24} />
            Método de Pago
          </h2>

          <p className="text-gray-700 capitalize">
            {orden.cliente.metodoPago === "transferencia"
              ? "Transferencia Bancaria"
              : "Pago contra entrega"}
          </p>

          {orden.cliente.metodoPago === "transferencia" && (
            <div className="mt-4 p-4 bg-blue-50 rounded-lg">
              <p className="font-semibold text-blue-900 mb-2">
                Datos para transferencia:
              </p>
              <div className="space-y-1 text-sm text-blue-800">
                <p>Banco: Banco Ejemplo</p>
                <p>Cuenta: 1234567890</p>
                <p>RUT: 12.345.678-9</p>
                <p>Nombre: Mi E-commerce SpA</p>
                <p className="mt-2 font-medium">
                  Monto a transferir: ${orden.total.toLocaleString()}
                </p>
              </div>
              <p className="text-xs text-blue-700 mt-3">
                * Por favor incluye tu número de orden en el mensaje de la
                transferencia
              </p>
            </div>
          )}
        </div>

        {/* Información adicional */}
        <div className="bg-blue-50 rounded-lg p-6 mb-6">
          <h3 className="font-semibold text-blue-900 mb-2">¿Qué sigue?</h3>
          <ul className="space-y-2 text-sm text-blue-800">
            <li className="flex items-start gap-2">
              <span>•</span>
              <span>
                Recibirás un email de confirmación con los detalles de tu pedido
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span>•</span>
              <span>
                {orden.cliente.metodoPago === "transferencia"
                  ? "Una vez confirmemos tu pago, procesaremos tu pedido"
                  : "Procesaremos tu pedido y te contactaremos para coordinar la entrega"}
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span>•</span>
              <span>El tiempo estimado de entrega es de 3-5 días hábiles</span>
            </li>
            <li className="flex items-start gap-2">
              <span>•</span>
              <span>Te notificaremos cuando tu pedido sea despachado</span>
            </li>
          </ul>
        </div>

        {/* Botones de acción */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/productos"
            className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            <Package size={20} />
            Seguir Comprando
          </Link>

          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 bg-gray-200 text-gray-800 px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
          >
            <Home size={20} />
            Volver al Inicio
          </Link>
        </div>
      </div>
    </div>
  );
}
