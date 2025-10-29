"use client";
import { useState } from "react";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { ShoppingCart, Minus, Plus, Check } from "lucide-react";

export default function DetalleProducto({ producto }) {
  const router = useRouter();
  const { addToCart } = useCart();

  const [selectedImage, setSelectedImage] = useState(0);
  const [cantidad, setCantidad] = useState(1);
  const [variantes, setVariantes] = useState({
    talla: producto.tallas?.[0] || "",
    color: producto.colores?.[0] || "",
  });

  const handleVarianteChange = (tipo, valor) => {
    setVariantes((prev) => ({
      ...prev,
      [tipo]: valor,
    }));
  };

  const handleCantidadChange = (increment) => {
    setCantidad((prev) => {
      const newValue = prev + increment;
      if (newValue < 1) return 1;
      if (newValue > producto.stock) {
        toast.error(`Stock disponible: ${producto.stock}`);
        return producto.stock;
      }
      return newValue;
    });
  };

  const handleAddToCart = () => {
    if (producto.stock === 0) {
      toast.error("Producto sin stock");
      return;
    }

    // Validar variantes requeridas
    if (producto.tallas && producto.tallas.length > 0 && !variantes.talla) {
      toast.error("Selecciona una talla");
      return;
    }

    if (producto.colores && producto.colores.length > 0 && !variantes.color) {
      toast.error("Selecciona un color");
      return;
    }

    addToCart(producto, cantidad, variantes);
    toast.success("Producto agregado al carrito", {
      icon: "🛒",
    });
  };

  const handleBuyNow = () => {
    handleAddToCart();
    setTimeout(() => {
      router.push("/carrito");
    }, 500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Galería de Imágenes */}
        <div className="space-y-4">
          {/* Imagen Principal */}
          <div className="relative aspect-square w-full bg-gray-300 rounded-lg overflow-hidden">
            <Image
              src={
                producto.imagenes?.[selectedImage] || "/placeholder-product.jpg"
              }
              alt={producto.nombre}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          {/* Miniaturas */}
          {producto.imagenes && producto.imagenes.length > 1 && (
            <div className="grid grid-cols-4 gap-2">
              {producto.imagenes.map((imagen, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`relative aspect-square rounded-lg overflow-hidden border-2 ${
                    selectedImage === index
                      ? "border-blue-600"
                      : "border-gray-200"
                  }`}
                >
                  <Image
                    src={imagen}
                    alt={`${producto.nombre} ${index + 1}`}
                    fill
                    className="object-cover"
                    sizes="150px"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Información del Producto */}
        <div className="space-y-6">
          {/* Título y Precio */}
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {producto.nombre}
            </h1>
            {producto.categoria && (
              <p className="text-sm text-gray-500 mb-4">
                Categoría:{" "}
                <span className="font-medium">{producto.categoria}</span>
              </p>
            )}
            <div className="flex items-baseline gap-3">
              <span className="text-4xl font-bold text-green-600">
                ${producto.precio?.toLocaleString()}
              </span>
              {producto.precioAnterior && (
                <span className="text-xl text-gray-400 line-through">
                  ${producto.precioAnterior?.toLocaleString()}
                </span>
              )}
            </div>
          </div>

          {/* Stock */}
          <div className="flex items-center gap-2">
            {producto.stock > 0 ? (
              <>
                <Check className="text-green-600" size={20} />
                <span className="text-green-600 font-medium">
                  En stock ({producto.stock} disponibles)
                </span>
              </>
            ) : (
              <span className="text-red-600 font-medium">Sin stock</span>
            )}
          </div>

          {/* Descripción */}
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              Descripción
            </h2>
            <p className="text-gray-600 leading-relaxed">
              {producto.descripcion}
            </p>
          </div>

          {/* Selección de Talla */}
          {producto.tallas && producto.tallas.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3">
                Talla
              </h3>
              <div className="flex flex-wrap gap-2">
                {producto.tallas.map((talla) => (
                  <button
                    key={talla}
                    onClick={() => handleVarianteChange("talla", talla)}
                    className={`px-4 py-2 border-2 rounded-lg font-medium transition-colors ${
                      variantes.talla === talla
                        ? "border-blue-600 bg-blue-50 text-blue-600"
                        : "border-gray-300 hover:border-gray-400"
                    }`}
                  >
                    {talla}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Selección de Color */}
          {producto.colores && producto.colores.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3">
                Color
              </h3>
              <div className="flex flex-wrap gap-2">
                {producto.colores.map((color) => (
                  <button
                    key={color}
                    onClick={() => handleVarianteChange("color", color)}
                    className={`px-4 py-2 border-2 rounded-lg font-medium transition-colors capitalize ${
                      variantes.color === color
                        ? "border-blue-600 bg-blue-50 text-blue-600"
                        : "border-gray-300 hover:border-gray-400"
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Selector de Cantidad */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">
              Cantidad
            </h3>
            <div className="flex items-center gap-3">
              <button
                onClick={() => handleCantidadChange(-1)}
                disabled={cantidad <= 1}
                className="w-10 h-10 flex items-center justify-center border-2 border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Minus size={20} />
              </button>
              <span className="text-xl font-semibold min-w-12 text-center">
                {cantidad}
              </span>
              <button
                onClick={() => handleCantidadChange(1)}
                disabled={cantidad >= producto.stock}
                className="w-10 h-10 flex items-center justify-center border-2 border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Plus size={20} />
              </button>
            </div>
          </div>

          {/* Botones de Acción */}
          <div className="space-y-3 pt-4">
            <button
              onClick={handleAddToCart}
              disabled={producto.stock === 0}
              className="w-full bg-blue-600 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <ShoppingCart size={24} />
              Agregar al Carrito
            </button>

            <button
              onClick={handleBuyNow}
              disabled={producto.stock === 0}
              className="w-full bg-green-600 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:bg-green-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              Comprar Ahora
            </button>
          </div>

          {/* Información Adicional */}
          {producto.caracteristicas && (
            <div className="border-t pt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Características
              </h3>
              <ul className="space-y-2">
                {producto.caracteristicas.map((caracteristica, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-2 text-gray-600"
                  >
                    <span className="text-blue-600 mt-1">•</span>
                    <span>{caracteristica}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Productos Relacionados (opcional) */}
      <div className="mt-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          También te puede interesar
        </h2>
        {/* Aquí puedes agregar productos relacionados */}
      </div>
    </div>
  );
}
