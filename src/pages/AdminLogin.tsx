import { useState } from "react";
import { useAdminAuth } from "@/hooks/useAdminAuth";

export default function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { login, isLoading, error } = useAdminAuth();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username && password) login(username, password);
  };

  return (
    <div className="min-h-screen bg-hey-bg bg-dots flex items-center justify-center px-6">
      <div className="w-full max-w-[420px] bg-hey-surface-low border-2 border-white p-8 md:p-12">
        <h1 className="text-headline text-hey-fuchsia mb-2">ADMIN</h1>
        <p className="text-hey-text-muted text-sm mb-10">
          Panel de administracion de HEY!
        </p>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div>
            <label className="label-bold text-white block mb-3">
              USUARIO
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="admin"
              required
              className="w-full bg-transparent border-0 border-b-2 border-white text-white text-base py-3 px-0 outline-none focus:border-hey-fuchsia transition-colors placeholder:text-hey-outline-dark"
            />
          </div>

          <div>
            <label className="label-bold text-white block mb-3">
              CONTRASENA
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••"
              required
              className="w-full bg-transparent border-0 border-b-2 border-white text-white text-base py-3 px-0 outline-none focus:border-hey-fuchsia transition-colors placeholder:text-hey-outline-dark"
            />
          </div>

          {error && (
            <p className="text-hey-error text-sm">
              Credenciales incorrectas.
            </p>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-4 bg-hey-fuchsia text-black label-bold hover:bg-white transition-all duration-150 disabled:opacity-50"
          >
            {isLoading ? "INGRESANDO..." : "INGRESAR"}
          </button>
        </form>

        <div className="mt-8 text-center">
          <a href="/" className="text-hey-text-muted text-sm hover:text-hey-fuchsia transition-colors">
            Volver al sitio
          </a>
        </div>
      </div>
    </div>
  );
}
