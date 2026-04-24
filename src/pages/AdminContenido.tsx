import { useState } from "react";
import { trpc } from "@/providers/trpc";
import AdminLayout from "@/components/AdminLayout";

export default function AdminContenido() {
  const utils = trpc.useUtils();
  const { data: heroContent } = trpc.content.list.useQuery({
    section: "hero",
  });
  const { data: contactContent } = trpc.content.list.useQuery({
    section: "contact",
  });

  const updateMutation = trpc.content.update.useMutation({
    onSuccess: () => {
      utils.content.list.invalidate();
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    },
  });

  const [saved, setSaved] = useState(false);

  // Get values from content
  const getValue = (items: typeof heroContent, key: string) =>
    items?.find((i) => i.key === key)?.value || "";

  const hero = {
    videoUrl: getValue(heroContent, "video_url"),
    titleLine1: getValue(heroContent, "title_line1"),
    titleLine2: getValue(heroContent, "title_line2"),
    buttonText: getValue(heroContent, "button_text"),
  };

  const contact = {
    description: getValue(contactContent, "description"),
  };

  const [form, setForm] = useState({
    videoUrl: hero.videoUrl,
    titleLine1: hero.titleLine1,
    titleLine2: hero.titleLine2,
    buttonText: hero.buttonText,
    contactDescription: contact.description,
  });

  // Update form when data loads
  useState(() => {
    if (heroContent || contactContent) {
      setForm({
        videoUrl: getValue(heroContent, "video_url"),
        titleLine1: getValue(heroContent, "title_line1"),
        titleLine2: getValue(heroContent, "title_line2"),
        buttonText: getValue(heroContent, "button_text"),
        contactDescription: getValue(contactContent, "description"),
      });
    }
  });

  const handleSave = () => {
    // Save hero content
    updateMutation.mutate({
      section: "hero",
      key: "video_url",
      value: form.videoUrl,
    });
    updateMutation.mutate({
      section: "hero",
      key: "title_line1",
      value: form.titleLine1,
    });
    updateMutation.mutate({
      section: "hero",
      key: "title_line2",
      value: form.titleLine2,
    });
    updateMutation.mutate({
      section: "hero",
      key: "button_text",
      value: form.buttonText,
    });

    // Save contact content
    updateMutation.mutate({
      section: "contact",
      key: "description",
      value: form.contactDescription,
    });
  };

  return (
    <AdminLayout>
      <div className="p-8 md:p-12">
        <div className="flex items-center justify-between mb-10">
          <h1 className="text-headline text-white">CONTENIDO</h1>
          {saved && (
            <span className="text-hey-green label-bold text-sm animate-fade-in">
              CAMBIOS GUARDADOS!
            </span>
          )}
        </div>

        {/* Hero Section */}
        <div className="bg-hey-surface-low border border-hey-surface-high p-6 md:p-8 mb-6">
          <h2 className="font-display font-bold text-lg text-hey-fuchsia mb-6">
            SECCION HERO
          </h2>

          <div className="space-y-6">
            <div>
              <label className="label-bold text-white block mb-3">
                VIDEO DE VIMEO (URL)
              </label>
              <input
                type="url"
                value={form.videoUrl}
                onChange={(e) =>
                  setForm({ ...form, videoUrl: e.target.value })
                }
                placeholder="https://vimeo.com/123456789"
                className="w-full bg-transparent border-0 border-b-2 border-white text-white py-3 outline-none focus:border-hey-fuchsia transition-colors placeholder:text-hey-outline-dark"
              />
            </div>

            <div>
              <label className="label-bold text-white block mb-3">
                TITULO LINEA 1 (blanco)
              </label>
              <input
                type="text"
                value={form.titleLine1}
                onChange={(e) =>
                  setForm({ ...form, titleLine1: e.target.value })
                }
                placeholder="IDEAS Y SOLUCIONES."
                className="w-full bg-transparent border-0 border-b-2 border-white text-white py-3 outline-none focus:border-hey-fuchsia transition-colors placeholder:text-hey-outline-dark"
              />
            </div>

            <div>
              <label className="label-bold text-white block mb-3">
                TITULO LINEA 2 (fucsia)
              </label>
              <input
                type="text"
                value={form.titleLine2}
                onChange={(e) =>
                  setForm({ ...form, titleLine2: e.target.value })
                }
                placeholder="TODO EN UNO."
                className="w-full bg-transparent border-0 border-b-2 border-white text-white py-3 outline-none focus:border-hey-fuchsia transition-colors placeholder:text-hey-outline-dark"
              />
            </div>

            <div>
              <label className="label-bold text-white block mb-3">
                TEXTO DEL BOTON
              </label>
              <input
                type="text"
                value={form.buttonText}
                onChange={(e) =>
                  setForm({ ...form, buttonText: e.target.value })
                }
                placeholder="MIRA MAS. HACE MENOS."
                className="w-full bg-transparent border-0 border-b-2 border-white text-white py-3 outline-none focus:border-hey-fuchsia transition-colors placeholder:text-hey-outline-dark"
              />
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="bg-hey-surface-low border border-hey-surface-high p-6 md:p-8 mb-10">
          <h2 className="font-display font-bold text-lg text-hey-fuchsia mb-6">
            SECCION CONTACTO
          </h2>

          <div>
            <label className="label-bold text-white block mb-3">
              TEXTO DESCRIPTIVO
            </label>
            <textarea
              value={form.contactDescription}
              onChange={(e) =>
                setForm({ ...form, contactDescription: e.target.value })
              }
              rows={3}
              className="w-full bg-transparent border-0 border-b-2 border-white text-white py-3 outline-none focus:border-hey-fuchsia transition-colors resize-none placeholder:text-hey-outline-dark"
            />
          </div>
        </div>

        <button
          onClick={handleSave}
          disabled={updateMutation.isPending}
          className="px-10 py-4 bg-hey-fuchsia text-black label-bold hover:bg-white transition-all duration-150 disabled:opacity-50"
        >
          {updateMutation.isPending ? "GUARDANDO..." : "GUARDAR CAMBIOS"}
        </button>
      </div>
    </AdminLayout>
  );
}
