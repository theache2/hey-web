import { trpc } from "@/providers/trpc";
import AdminLayout from "@/components/AdminLayout";

export default function AdminDashboard() {
  const { data: allVideos } = trpc.video.list.useQuery();
  const { data: featured } = trpc.video.featured.useQuery();
  const { data: services } = trpc.service.list.useQuery();

  const stats = [
    {
      label: "VIDEOS TOTALES",
      value: allVideos?.length || 0,
    },
    {
      label: "DESTACADOS EN HOME",
      value: featured?.length || 0,
    },
    {
      label: "SERVICIOS",
      value: services?.length || 0,
    },
  ];

  return (
    <AdminLayout>
      <div className="p-8 md:p-12">
        <h1 className="text-headline text-white mb-10">DASHBOARD</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-hey-surface-low border border-hey-surface-high p-8"
            >
              <p className="label-bold text-hey-text-muted mb-4">
                {stat.label}
              </p>
              <p className="text-5xl font-display font-bold text-hey-fuchsia">
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-hey-surface-low border border-hey-surface-high p-8">
          <h2 className="font-display font-bold text-xl text-white mb-4">
            INSTRUCCIONES
          </h2>
          <ul className="space-y-3 text-hey-text-muted text-sm">
            <li className="flex gap-2">
              <span className="text-hey-fuchsia">1.</span>
              Ve a VIDEOS para agregar, editar y reordenar videos de Vimeo.
            </li>
            <li className="flex gap-2">
              <span className="text-hey-fuchsia">2.</span>
              Marca hasta 6 videos como "destacados" para que aparezcan en la
              seccion ULTIMOS TRABAJOS de la home.
            </li>
            <li className="flex gap-2">
              <span className="text-hey-fuchsia">3.</span>
              En SOLUCIONES podes editar los textos e imagenes de los 4
              servicios.
            </li>
            <li className="flex gap-2">
              <span className="text-hey-fuchsia">4.</span>
              En CONTENIDO podes editar textos del sitio (hero, contacto).
            </li>
          </ul>
        </div>
      </div>
    </AdminLayout>
  );
}
