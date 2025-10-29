import { getProductos } from "@/lib/firebase/firestore";
import ProductCard from "@/components/ui/ProductCard";

export const metadata = {
  title: "Inicio - Mi E-commerce",
  description: "Bienvenido a nuestra tienda online",
};

async function getProductosDestacados() {
  try {
    const productos = await getProductos();
    return productos.slice(0, 8); // Mostrar solo 8 productos destacados
  } catch (error) {
    console.error("Error al obtener productos:", error);
    return [];
  }
}

export default async function HomePage() {
  const productosDestacados = await getProductosDestacados();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-linear-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Bienvenido a Mi Tienda
          </h1>
          <p className="text-xl md:text-2xl mb-8">
            Encuentra los mejores productos al mejor precio
          </p>
          <a
            href="/productos"
            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors"
          >
            Ver Productos
          </a>
        </div>
      </section>

      {/* Productos Destacados */}
      <section className="py-16 bg-gray-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
            Productos Destacados
          </h2>

          {productosDestacados.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-600">No hay productos disponibles</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {productosDestacados.map((producto) => (
                <ProductCard key={producto.id} producto={producto} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
