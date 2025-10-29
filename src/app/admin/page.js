"use client";
import { useAuth } from "@/context/AuthContext";
import Link from "next/link";
import { Package, Plus, ShoppingBag, Users } from "lucide-react";

export default function AdminPage() {
  const { user } = useAuth();

  const menuItems = [
    {
      title: "Gestión de Productos",
      description: "Crear, editar y eliminar productos",
      icon: Package,
      href: "/admin/productos",
      color: "blue",
    },
    {
      title: "Órdenes",
      description: "Ver y gestionar órdenes de compra",
      icon: ShoppingBag,
      href: "/admin/ordenes",
      color: "green",
    },
    {
      title: "Agregar Producto",
      description: "Añadir un nuevo producto al catálogo",
      icon: Plus,
      href: "/admin/productos/nuevo",
      color: "purple",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-400 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Panel de Administración
          </h1>
          <p className="text-gray-600">Bienvenido, {user?.email}</p>
        </div>

        {/* Menu Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const colorClasses = {
              blue: "bg-blue-500",
              green: "bg-green-500",
              purple: "bg-purple-500",
            };

            return (
              <Link
                key={item.href}
                href={item.href}
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
              >
                <div
                  className={`${
                    colorClasses[item.color]
                  } w-12 h-12 rounded-lg flex items-center justify-center mb-4`}
                >
                  <Icon className="text-white" size={24} />
                </div>
                <h2 className="text-xl font-bold text-gray-900 mb-2">
                  {item.title}
                </h2>
                <p className="text-gray-600">{item.description}</p>
              </Link>
            );
          })}
        </div>

        {/* Stats Cards (Opcional) */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">Total Productos</p>
                <p className="text-3xl font-bold text-gray-900">--</p>
              </div>
              <Package className="text-blue-500" size={40} />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">Órdenes Pendientes</p>
                <p className="text-3xl font-bold text-gray-900">--</p>
              </div>
              <ShoppingBag className="text-green-500" size={40} />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">Ventas del Mes</p>
                <p className="text-3xl font-bold text-gray-900">$--</p>
              </div>
              <Users className="text-purple-500" size={40} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
