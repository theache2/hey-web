import { Routes, Route, Navigate } from "react-router";
import { useAdminAuth } from "@/hooks/useAdminAuth";
import Home from "./pages/Home";
import Proyectos from "./pages/Proyectos";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import AdminVideos from "./pages/AdminVideos";
import AdminSoluciones from "./pages/AdminSoluciones";
import AdminContenido from "./pages/AdminContenido";
import NotFound from "./pages/NotFound";

function AdminRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAdminAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-hey-bg flex items-center justify-center">
        <div className="text-hey-fuchsia label-bold animate-pulse">
          CARGANDO...
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  return <>{children}</>;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/proyectos" element={<Proyectos />} />
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route
        path="/admin"
        element={
          <AdminRoute>
            <AdminDashboard />
          </AdminRoute>
        }
      />
      <Route
        path="/admin/videos"
        element={
          <AdminRoute>
            <AdminVideos />
          </AdminRoute>
        }
      />
      <Route
        path="/admin/soluciones"
        element={
          <AdminRoute>
            <AdminSoluciones />
          </AdminRoute>
        }
      />
      <Route
        path="/admin/contenido"
        element={
          <AdminRoute>
            <AdminContenido />
          </AdminRoute>
        }
      />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
