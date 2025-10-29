import { getProducto } from "@/lib/firebase/firestore";
import { notFound } from "next/navigation";
import DetalleProducto from "@/components/productos/DetalleProducto";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const producto = await getProducto(id);

  if (!producto) {
    return {
      title: "Producto no encontrado",
    };
  }

  return {
    title: `${producto.nombre} - Mi E-commerce`,
    description: producto.descripcion,
  };
}

export default async function ProductoDetallePage({ params }) {
  // Desempaquetar params por si es una Promise
  const { id } = await params;
  const producto = await getProducto(id);

  if (!producto) {
    notFound();
  }

  return <DetalleProducto producto={producto} />;
}
