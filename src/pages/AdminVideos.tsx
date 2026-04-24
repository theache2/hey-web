import { useState } from "react";
import { trpc } from "@/providers/trpc";
import AdminLayout from "@/components/AdminLayout";
import type { Video } from "@db/schema";

type FormData = {
  vimeoUrl: string;
  title: string;
  description: string;
  category: string;
  featuredOnHome: boolean;
  isActive: boolean;
};

const emptyForm: FormData = {
  vimeoUrl: "",
  title: "",
  description: "",
  category: "",
  featuredOnHome: false,
  isActive: true,
};

export default function AdminVideos() {
  const utils = trpc.useUtils();
  const { data: videos, isLoading } = trpc.video.list.useQuery();
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<FormData>(emptyForm);
  const [fetchingThumb, setFetchingThumb] = useState(false);

  const createMutation = trpc.video.create.useMutation({
    onSuccess: () => {
      utils.video.list.invalidate();
      utils.video.featured.invalidate();
      closeModal();
    },
  });

  const updateMutation = trpc.video.update.useMutation({
    onSuccess: () => {
      utils.video.list.invalidate();
      utils.video.featured.invalidate();
      closeModal();
    },
  });

  const deleteMutation = trpc.video.delete.useMutation({
    onSuccess: () => {
      utils.video.list.invalidate();
      utils.video.featured.invalidate();
    },
  });

  const toggleFeaturedMutation = trpc.video.toggleFeatured.useMutation({
    onSuccess: () => {
      utils.video.list.invalidate();
      utils.video.featured.invalidate();
    },
  });

  const closeModal = () => {
    setShowModal(false);
    setEditingId(null);
    setForm(emptyForm);
  };

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  const openEdit = (video: Video) => {
    setEditingId(video.id);
    setForm({
      vimeoUrl: video.vimeoUrl,
      title: video.title,
      description: video.description || "",
      category: video.category || "",
      featuredOnHome: video.featuredOnHome,
      isActive: video.isActive,
    });
    setShowModal(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      updateMutation.mutate({ id: editingId, ...form });
    } else {
      createMutation.mutate(form);
    }
  };

  const handleVimeoUrlBlur = async () => {
    if (!form.vimeoUrl) return;
    const match = form.vimeoUrl.match(/vimeo\.com\/(\d+)/);
    if (match && !form.title) {
      setFetchingThumb(true);
      try {
        const result = await utils.client.video.fetchVimeoThumbnail.query({
          vimeoId: match[1],
        });
        if (result.thumbnailUrl && !form.title) {
          // Try to fetch title from oembed
          const response = await fetch(
            `https://vimeo.com/api/oembed.json?url=https://vimeo.com/${match[1]}`
          );
          if (response.ok) {
            const data = await response.json();
            setForm((prev) => ({
              ...prev,
              title: data.title || prev.title,
            }));
          }
        }
      } catch {
        // ignore
      }
      setFetchingThumb(false);
    }
  };

  return (
    <AdminLayout>
      <div className="p-8 md:p-12">
        <div className="flex items-center justify-between mb-10">
          <h1 className="text-headline text-white">VIDEOS</h1>
          <button
            onClick={openCreate}
            className="px-6 py-3 bg-hey-fuchsia text-black label-bold hover:bg-white transition-all duration-150"
          >
            + NUEVO VIDEO
          </button>
        </div>

        {isLoading ? (
          <p className="text-hey-text-muted">Cargando...</p>
        ) : !videos?.length ? (
          <div className="bg-hey-surface-low border border-hey-surface-high p-12 text-center">
            <p className="text-hey-text-muted text-lg mb-4">
              No hay videos cargados.
            </p>
            <button
              onClick={openCreate}
              className="text-hey-fuchsia label-bold hover:underline"
            >
              Agregar el primero
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-hey-surface-high">
                  <th className="text-left label-bold text-hey-text-muted py-4 pr-4">
                    MINIATURA
                  </th>
                  <th className="text-left label-bold text-hey-text-muted py-4 pr-4">
                    TITULO
                  </th>
                  <th className="text-left label-bold text-hey-text-muted py-4 pr-4">
                    CATEGORIA
                  </th>
                  <th className="text-left label-bold text-hey-text-muted py-4 pr-4">
                    DESTACADO
                  </th>
                  <th className="text-left label-bold text-hey-text-muted py-4 pr-4">
                    ACTIVO
                  </th>
                  <th className="text-right label-bold text-hey-text-muted py-4">
                    ACCIONES
                  </th>
                </tr>
              </thead>
              <tbody>
                {videos.map((video) => (
                  <tr
                    key={video.id}
                    className="border-b border-hey-surface-high hover:bg-hey-surface-low transition-colors"
                  >
                    <td className="py-4 pr-4">
                      <img
                        src={
                          video.thumbnailUrl ||
                          video.vimeoThumbnailUrl ||
                          "/images/hero-poster.jpg"
                        }
                        alt={video.title}
                        className="w-12 h-12 object-cover border border-hey-surface-high"
                      />
                    </td>
                    <td className="py-4 pr-4">
                      <p className="text-white font-display font-bold text-sm">
                        {video.title}
                      </p>
                      <p className="text-hey-text-muted text-xs mt-1 line-clamp-1">
                        {video.vimeoUrl}
                      </p>
                    </td>
                    <td className="py-4 pr-4">
                      <span className="text-hey-text-muted text-sm">
                        {video.category || "-"}
                      </span>
                    </td>
                    <td className="py-4 pr-4">
                      <button
                        onClick={() =>
                          toggleFeaturedMutation.mutate({
                            id: video.id,
                            featuredOnHome: !video.featuredOnHome,
                          })
                        }
                        className={`w-12 h-6 flex items-center transition-all duration-200 ${
                          video.featuredOnHome
                            ? "bg-hey-fuchsia justify-end"
                            : "bg-hey-surface-high justify-start"
                        }`}
                      >
                        <div className="w-5 h-5 bg-white mx-0.5" />
                      </button>
                    </td>
                    <td className="py-4 pr-4">
                      <span
                        className={`label-bold text-[10px] px-2 py-1 ${
                          video.isActive
                            ? "bg-hey-green/20 text-hey-green"
                            : "bg-hey-error/20 text-hey-error"
                        }`}
                      >
                        {video.isActive ? "SI" : "NO"}
                      </span>
                    </td>
                    <td className="py-4 text-right">
                      <button
                        onClick={() => openEdit(video)}
                        className="text-hey-fuchsia text-sm hover:underline mr-4"
                      >
                        Editar
                      </button>
                      <button
                        onClick={() => {
                          if (
                            confirm(
                              "Seguro que queres eliminar este video?"
                            )
                          ) {
                            deleteMutation.mutate({ id: video.id });
                          }
                        }}
                        className="text-hey-error text-sm hover:underline"
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div
          className="fixed inset-0 z-[200] bg-black/80 flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div className="bg-hey-surface-low border-2 border-white w-full max-w-[600px] max-h-[90vh] overflow-auto p-8">
            <h2 className="text-headline text-white text-2xl mb-8">
              {editingId ? "EDITAR VIDEO" : "NUEVO VIDEO"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="label-bold text-white block mb-3">
                  URL DE VIMEO
                </label>
                <input
                  type="url"
                  value={form.vimeoUrl}
                  onChange={(e) =>
                    setForm({ ...form, vimeoUrl: e.target.value })
                  }
                  onBlur={handleVimeoUrlBlur}
                  placeholder="https://vimeo.com/123456789"
                  required
                  className="w-full bg-transparent border-0 border-b-2 border-white text-white py-3 outline-none focus:border-hey-fuchsia transition-colors placeholder:text-hey-outline-dark"
                />
                {fetchingThumb && (
                  <p className="text-hey-text-muted text-xs mt-2">
                    Obteniendo datos de Vimeo...
                  </p>
                )}
              </div>

              <div>
                <label className="label-bold text-white block mb-3">
                  TITULO
                </label>
                <input
                  type="text"
                  value={form.title}
                  onChange={(e) =>
                    setForm({ ...form, title: e.target.value })
                  }
                  required
                  className="w-full bg-transparent border-0 border-b-2 border-white text-white py-3 outline-none focus:border-hey-fuchsia transition-colors placeholder:text-hey-outline-dark"
                />
              </div>

              <div>
                <label className="label-bold text-white block mb-3">
                  DESCRIPCION
                </label>
                <textarea
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  rows={3}
                  className="w-full bg-transparent border-0 border-b-2 border-white text-white py-3 outline-none focus:border-hey-fuchsia transition-colors resize-none placeholder:text-hey-outline-dark"
                />
              </div>

              <div>
                <label className="label-bold text-white block mb-3">
                  CATEGORIA
                </label>
                <input
                  type="text"
                  value={form.category}
                  onChange={(e) =>
                    setForm({ ...form, category: e.target.value })
                  }
                  placeholder="Ej: BTL, Eventos, Digital"
                  className="w-full bg-transparent border-0 border-b-2 border-white text-white py-3 outline-none focus:border-hey-fuchsia transition-colors placeholder:text-hey-outline-dark"
                />
              </div>

              <div className="flex gap-8">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.featuredOnHome}
                    onChange={(e) =>
                      setForm({ ...form, featuredOnHome: e.target.checked })
                    }
                    className="w-5 h-5 accent-hey-fuchsia"
                  />
                  <span className="label-bold text-white text-[11px]">
                    DESTACAR EN HOME
                  </span>
                </label>

                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.isActive}
                    onChange={(e) =>
                      setForm({ ...form, isActive: e.target.checked })
                    }
                    className="w-5 h-5 accent-hey-fuchsia"
                  />
                  <span className="label-bold text-white text-[11px]">
                    ACTIVO
                  </span>
                </label>
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="submit"
                  disabled={
                    createMutation.isPending || updateMutation.isPending
                  }
                  className="flex-1 py-4 bg-hey-fuchsia text-black label-bold hover:bg-white transition-all duration-150 disabled:opacity-50"
                >
                  {createMutation.isPending || updateMutation.isPending
                    ? "GUARDANDO..."
                    : "GUARDAR"}
                </button>
                <button
                  type="button"
                  onClick={closeModal}
                  className="flex-1 py-4 border-2 border-white text-white label-bold hover:bg-white hover:text-black transition-all duration-150"
                >
                  CANCELAR
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
