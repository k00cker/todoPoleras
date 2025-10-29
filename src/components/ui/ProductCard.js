import Image from "next/image";
import Link from "next/link";

export default function ProductCard({ producto }) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative h-48 w-full">
        <Image
          src={producto.imagenes?.[0] || "/placeholder-product.jpg"}
          alt={producto.nombre}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-2 truncate">
          {producto.nombre}
        </h3>
        <p className="text-gray-600 text-sm mb-2 line-clamp-2">
          {producto.descripcion}
        </p>
        <div className="flex justify-between items-center">
          <span className="text-2xl font-bold text-green-600">
            ${producto.precio?.toLocaleString()}
          </span>
          <span className="text-sm text-gray-500">Stock: {producto.stock}</span>
        </div>
        <Link
          href={`/productos/${producto.id}`}
          className="mt-3 w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors inline-block text-center"
        >
          Ver Detalles
        </Link>
      </div>
    </div>
  );
}
