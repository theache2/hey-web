import { getDb } from "../api/queries/connection";
import * as schema from "./schema";
import bcrypt from "bcryptjs";

async function seed() {
  const db = getDb();
  console.log("Seeding database...");

  // ─── Seed admin user ───
  const existingAdmin = await db.select().from(schema.localAdmins).where(
    // @ts-ignore
    (t: typeof schema.localAdmins) => t.username === "admin"
  );

  if (!existingAdmin.length) {
    const hash = await bcrypt.hash("admin123", 10);
    await db.insert(schema.localAdmins).values({
      username: "admin",
      passwordHash: hash,
    });
    console.log("Created default admin (username: admin, password: admin123)");
  }

  // ─── Seed service cards ───
  const existingServices = await db.select().from(schema.serviceCards);
  if (!existingServices.length) {
    await db.insert(schema.serviceCards).values([
      {
        title: "ACTIVACIONES BTL",
        description: "Creamos experiencias fisicas que conectan marcas con personas. Desde activaciones de calle y sampling hasta stunts de alto impacto, generamos interaccion real con tu audiencia en espacios publicos, centros comerciales y eventos.",
        imageUrl: "/images/service-btl.jpg",
        displayOrder: 0,
        isActive: true,
      },
      {
        title: "DISENO INTEGRAL Y BRANDING",
        description: "Desarrollamos identidades visuales completas que cuentan tu historia. Logo, paleta de color, tipografias, manual de marca y todas las piezas graficas que necesitas para comunicar con coherencia en cada punto de contacto.",
        imageUrl: "/images/service-branding.jpg",
        displayOrder: 1,
        isActive: true,
      },
      {
        title: "DESARROLLOS TECH",
        description: "Realidad aumentada, aplicaciones interactivas, instalaciones digitales, photobooths tecnologicos y experiencias inmersivas. Llevamos tu marca al siguiente nivel con innovacion digital de vanguardia.",
        imageUrl: "/images/service-tech.jpg",
        displayOrder: 2,
        isActive: true,
      },
      {
        title: "PRODUCCION DE EVENTOS",
        description: "Concepcion, logistica y ejecucion integral de eventos corporativos, lanzamientos de producto, festivales y experiencias presenciales. Cuidamos cada detalle tecnico y creativo para que tu evento sea memorable.",
        imageUrl: "/images/service-events.jpg",
        displayOrder: 3,
        isActive: true,
      },
    ]);
    console.log("Seeded 4 service cards");
  }

  // ─── Seed site content ───
  const existingContent = await db.select().from(schema.siteContent);
  if (!existingContent.length) {
    await db.insert(schema.siteContent).values([
      {
        section: "hero",
        key: "video_url",
        value: "https://vimeo.com/1114921556",
        mediaUrl: null,
      },
      {
        section: "hero",
        key: "title_line1",
        value: "IDEAS Y SOLUCIONES.",
        mediaUrl: null,
      },
      {
        section: "hero",
        key: "title_line2",
        value: "TODO EN UNO.",
        mediaUrl: null,
      },
      {
        section: "hero",
        key: "button_text",
        value: "MIRÁ LO QUE HACEMOS.",
        mediaUrl: null,
      },
      {
        section: "contact",
        key: "description",
        value: "Tenes un proyecto en mente? Contanos que necesitas y te damos una solucion a la medida.",
        mediaUrl: null,
      },
    ]);
    console.log("Seeded site content");
  }

  console.log("Done.");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed error:", err);
  process.exit(1);
});
