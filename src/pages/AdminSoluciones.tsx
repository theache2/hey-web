import { useState } from "react";
import { trpc } from "@/providers/trpc";
import AdminLayout from "@/components/AdminLayout";
import type { ServiceCard } from "@db/schema";

export default function AdminSoluciones() {
  const utils = trpc.useUtils();
  const { data: services, isLoading } = trpc.service.list.useQuery();
  const [editing, setEditing] = useState<ServiceCard | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  const updateMutation = trpc.service.update.useMutation({
    onSuccess: () => {
      utils.service.list.invalidate();
      setEditing(null);
    },
  });

  const openEdit = (service: ServiceCard) => {
    setEditing(service);
    setTitle(service.title);
    setDescription(service.description || "");
    setImageUrl(service.imageUrl);
  };

  const handleSave = () => {
    if (!editing) return;
    updateMutation.mutate({
      id: editing.id,
      title,
      description,
      imageUrl,
    });
  };

  return (
    <AdminLayout>
      <div className="p-8 md:p-12">
        <h1 className="text-headline text-white mb-10">SOLUCIONES</h1>

        {isLoading ? (
          <p className="text-hey-text-muted">Cargando...</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services?.map((service) => (
              <div
                key={service.id}
                className="border border-hey-surface-high overflow-hidden"
              >
                <div className="relative aspect-[16/9] overflow-hidden">
                  <img
                    src={service.imageUrl}
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 bg-hey-surface-low">
                  <p className="label-bold text-hey-fuchsia mb-2">
                    {service.title}
                  </p>
                  <p className="text-hey-text-muted text-sm line-clamp-3 mb-4">
                    {service.description}
                  </p>
                  <button
                    onClick={() => openEdit(service)}
                    className="text-hey-fuchsia text-sm hover:underline label-bold"
                  >
                    EDITAR
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Edit Modal */}
        {editing && (
          <div
            className="fixed inset-0 z-[200] bg-black/80 flex items-center justify-center p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) setEditing(null);
            }}
          >
            <div className="bg-hey-surface-low border-2 border-white w-full max-w-[500px] p-8">
              <h2 className="font-display font-bold text-xl text-white mb-6">
                EDITAR SERVICIO
              </h2>

              <div className="space-y-6">
                <div>
                  <label className="label-bold text-white block mb-3">
                    TITULO
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full bg-transparent border-0 border-b-2 border-white text-white py-3 outline-none focus:border-hey-fuchsia transition-colors"
                  />
                </div>

                <div>
                  <label className="label-bold text-white block mb-3">
                    DESCRIPCION
                  </label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={4}
                    className="w-full bg-transparent border-0 border-b-2 border-white text-white py-3 outline-none focus:border-hey-fuchsia transition-colors resize-none"
                  />
                </div>

                <div>
                  <label className="label-bold text-white block mb-3">
                    URL DE IMAGEN
                  </label>
                  <input
                    type="text"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="https://..."
                    className="w-full bg-transparent border-0 border-b-2 border-white text-white py-3 outline-none focus:border-hey-fuchsia transition-colors placeholder:text-hey-outline-dark"
                  />
                  <p className="text-hey-text-muted text-xs mt-2">
                    Podes subir la imagen a cualquier servicio de hosting y
                    pegar la URL aqui.
                  </p>
                </div>

                <div className="flex gap-4 pt-4">
                  <button
                    onClick={handleSave}
                    disabled={updateMutation.isPending}
                    className="flex-1 py-4 bg-hey-fuchsia text-black label-bold hover:bg-white transition-all duration-150 disabled:opacity-50"
                  >
                    {updateMutation.isPending ? "GUARDANDO..." : "GUARDAR"}
                  </button>
                  <button
                    onClick={() => setEditing(null)}
                    className="flex-1 py-4 border-2 border-white text-white label-bold hover:bg-white hover:text-black transition-all duration-150"
                  >
                    CANCELAR
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
