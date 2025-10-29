"use client";
import { useState, useEffect } from "react";
import { getOrdenes } from "@/lib/firebase/firestore";
import {
  Package,
  Calendar,
  DollarSign,
  User,
  MapPin,
  Phone,
} from "lucide-react";
import toast from "react-hot-toast";

export default function AdminOrdenesPage() {
  const [ordenes, setOrdenes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrden, setSelectedOrden] = useState(null);

  useEffect(() => {
    fetchOrdenes();
  }, []);

  const fetchOrdenes = async () => {
    try {
      const ordenesData = await getOrdenes();
      setOrdenes(ordenesData);
    } catch (error) {
      console.error("Error al cargar órdenes:", error);
      toast.error("Error al cargar órdenes");
    } finally {
      setLoading(false);
    }
  };

  const formatFecha = (fecha) => {
    return new Date(fecha).toLocaleDateString("es-ES", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getEstadoColor = (estado) => {
    switch (estado) {
      case "pendiente":
        return "bg-yellow-100 text-yellow-800";
      case "procesando":
        return "bg-blue-100 text-blue-800";
      case "enviado":
        return "bg-purple-100 text-purple-800";
      case "entregado":
        return "bg-green-100 text-green-800";
      case "cancelado":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-300 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Órdenes de Compra
          </h1>
          <p className="text-gray-600">Total: {ordenes.length} órdenes</p>
        </div>

        {/* Lista de Órdenes */}
        {ordenes.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <Package className="mx-auto text-gray-900 mb-4" size={80} />
            <p className="text-gray-600 text-lg">No hay órdenes registradas</p>
          </div>
        ) : (
          <div className="space-y-4">
            {ordenes.map((orden) => (
              <div
                key={orden.id}
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="p-6">
                  {/* Header de la Orden */}
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-bold text-gray-900">
                          Orden #{orden.id.slice(-8)}
                        </h3>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${getEstadoColor(
                            orden.estado
                          )}`}
                        >
                          {orden.estado}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Calendar size={16} />
                        {formatFecha(orden.fecha)}
                      </div>
                    </div>

                    <div className="mt-3 md:mt-0 text-left md:text-right">
                      <p className="text-sm text-gray-600 mb-1">Total</p>
                      <p className="text-3xl font-bold text-green-600">
                        ${orden.total?.toLocaleString()}
                      </p>
                    </div>
                  </div>

                  {/* Detalles */}
                  <button
                    onClick={() =>
                      setSelectedOrden(
                        selectedOrden === orden.id ? null : orden.id
                      )
                    }
                    className="text-blue-600 hover:text-blue-700 font-medium text-sm"
                  >
                    {selectedOrden === orden.id
                      ? "Ocultar detalles"
                      : "Ver detalles"}
                  </button>

                  {/* Información expandida */}
                  {selectedOrden === orden.id && (
                    <div className="mt-6 pt-6 border-t grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Cliente */}
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                          <User size={20} />
                          Información del Cliente
                        </h4>
                        <div className="space-y-2 text-sm">
                          <p>
                            <span className="text-gray-600">Nombre:</span>{" "}
                            <span className="font-medium">
                              {orden.cliente.nombre} {orden.cliente.apellido}
                            </span>
                          </p>
                          <p>
                            <span className="text-gray-600">Email:</span>{" "}
                            <span className="font-medium">
                              {orden.cliente.email}
                            </span>
                          </p>
                          <p className="flex items-center gap-1">
                            <Phone size={14} className="text-gray-600" />
                            <span className="font-medium">
                              {orden.cliente.telefono}
                            </span>
                          </p>
                          <div className="flex items-start gap-1">
                            <MapPin size={14} className="text-gray-600 mt-1" />
                            <div>
                              <p className="font-medium">
                                {orden.cliente.direccion}
                              </p>
                              <p className="text-gray-600">
                                {orden.cliente.ciudad}, {orden.cliente.region}
                              </p>
                              <p className="text-gray-600">
                                CP: {orden.cliente.codigoPostal}
                              </p>
                            </div>
                          </div>
                          <p className="pt-2">
                            <span className="text-gray-600">
                              Método de pago:
                            </span>{" "}
                            <span className="font-medium capitalize">
                              {orden.cliente.metodoPago === "transferencia"
                                ? "Transferencia Bancaria"
                                : "Pago contra entrega"}
                            </span>
                          </p>
                        </div>
                      </div>

                      {/* Productos */}
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                          <Package size={20} />
                          Productos
                        </h4>
                        <div className="space-y-3">
                          {orden.productos.map((producto, index) => (
                            <div
                              key={index}
                              className="bg-gray-300 p-3 rounded-lg"
                            >
                              <p className="font-medium text-gray-900">
                                {producto.nombre}
                              </p>
                              {producto.variantes && (
                                <p className="text-xs text-gray-600 mt-1">
                                  {producto.variantes.talla &&
                                    `Talla: ${producto.variantes.talla}`}
                                  {producto.variantes.talla &&
                                    producto.variantes.color &&
                                    " | "}
                                  {producto.variantes.color &&
                                    `Color: ${producto.variantes.color}`}
                                </p>
                              )}
                              <div className="flex justify-between items-center mt-2">
                                <span className="text-sm text-gray-600">
                                  Cantidad: {producto.cantidad}
                                </span>
                                <span className="font-semibold text-gray-900">
                                  ${producto.subtotal?.toLocaleString()}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
