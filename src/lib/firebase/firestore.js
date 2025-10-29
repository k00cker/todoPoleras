import { db } from "./config";
import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
} from "firebase/firestore";

// Productos
export const getProductos = async () => {
  const querySnapshot = await getDocs(collection(db, "productos"));
  return querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
};

export const getProducto = async (id) => {
  if (!id) return null;

  const docRef = doc(db, "productos", id);
  const docSnap = await getDoc(docRef);
  return docSnap.exists() ? { id: docSnap.id, ...docSnap.data() } : null;
};

export const addProducto = async (producto) => {
  return await addDoc(collection(db, "productos"), producto);
};

export const updateProducto = async (id, producto) => {
  const docRef = doc(db, "productos", id);
  return await updateDoc(docRef, producto);
};

export const deleteProducto = async (id) => {
  return await deleteDoc(doc(db, "productos", id));
};

// Órdenes
export const addOrden = async (orden) => {
  return await addDoc(collection(db, "ordenes"), {
    ...orden,
    fecha: new Date().toISOString(),
  });
};

export const getOrdenes = async () => {
  const querySnapshot = await getDocs(
    query(collection(db, "ordenes"), orderBy("fecha", "desc"))
  );
  return querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
};

export const updateStockProducto = async (id, cantidadVendida) => {
  const producto = await getProducto(id);
  if (!producto) throw new Error("Producto no encontrado");

  const nuevoStock = producto.stock - cantidadVendida;
  if (nuevoStock < 0) throw new Error("Stock insuficiente");

  const docRef = doc(db, "productos", id);
  await updateDoc(docRef, { stock: nuevoStock });

  return nuevoStock;
};
