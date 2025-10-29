import ProtectedRoute from "@/components/auth/ProtectedRoute";

export const metadata = {
  title: "Panel de Administración - Mi E-commerce",
  description: "Panel de administración de productos",
};

export default function AdminLayout({ children }) {
  return <ProtectedRoute>{children}</ProtectedRoute>;
}
