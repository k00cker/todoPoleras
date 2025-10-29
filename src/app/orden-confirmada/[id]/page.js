import { getDoc, doc } from "firebase/firestore";
import { db } from "@/lib/firebase/config";
import { notFound } from "next/navigation";
import OrdenConfirmada from "@/components/orden/OrdenConfirmada";

async function getOrden(id) {
  try {
    const ordenRef = doc(db, "ordenes", id);
    const ordenSnap = await getDoc(ordenRef);

    if (!ordenSnap.exists()) {
      return null;
    }

    return { id: ordenSnap.id, ...ordenSnap.data() };
  } catch (error) {
    console.error("Error al obtener orden:", error);
    return null;
  }
}

export default async function OrdenConfirmadaPage({ params }) {
  const orden = await getOrden(params.id);

  if (!orden) {
    notFound();
  }

  return <OrdenConfirmada orden={orden} />;
}
