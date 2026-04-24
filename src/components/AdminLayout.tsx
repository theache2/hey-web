import { Link, useLocation } from "react-router";
import { useAdminAuth } from "@/hooks/useAdminAuth";
import type { ReactNode } from "react";

export default function AdminLayout({ children }: { children: ReactNode }) {
  const { logout } = useAdminAuth();
  const location = useLocation();

  const navItems = [
    { path: "/admin", label: "DASHBOARD" },
    { path: "/admin/videos", label: "VIDEOS" },
    { path: "/admin/soluciones", label: "SOLUCIONES" },
    { path: "/admin/contenido", label: "CONTENIDO" },
  ];

  return (
    <div className="min-h-screen bg-hey-bg flex">
      {/* Sidebar */}
      <aside className="w-[200px] bg-black border-r-2 border-hey-surface-high flex-shrink-0 flex flex-col">
        <div className="p-6 border-b border-hey-surface-high">
          <Link to="/">
            <img src="/hey-logo.png" alt="HEY!" className="h-[24px] w-auto" />
          </Link>
        </div>

        <nav className="flex-1 py-4">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`block px-6 py-4 label-bold transition-all duration-100 ${
                location.pathname === item.path
                  ? "bg-hey-fuchsia text-black"
                  : "text-white hover:text-hey-fuchsia"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="p-6 border-t border-hey-surface-high">
          <button
            onClick={logout}
            className="label-bold text-hey-text-muted hover:text-hey-fuchsia transition-colors"
          >
            CERRAR SESION
          </button>
        </div>
      </aside>

      {/* Content */}
      <main className="flex-1 overflow-auto">
        {children}
      </main>
    </div>
  );
}
