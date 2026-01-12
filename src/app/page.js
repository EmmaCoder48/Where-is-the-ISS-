import Hero from "./components/Hero/Hero";
import DataSection from "./components/DataSection/DataSection";
import IssSection from "./components/IssSection/IssSection";
import Footer from "./components/Footer/Footer";

/**
 * COMPONENTE: Home (Página Principal)
 * ROL: Punto de entrada de la aplicación.
 * ESTRUCTURA: Organiza las secciones en un flujo vertical (Landing Page).
 */
export default function Home() {
  // LOG DE SERVIDOR: Útil para verificar que el renderizado inicial se está ejecutando correctamente.
  console.log("Sistema de Control ISS: Inicializando módulos...");

  return (
    <>
      {/* 1. SECCIÓN DE IMPACTO: Introducción visual y mensaje principal (Hero) */}
      <Hero />

      {/* 2. NÚCLEO TÉCNICO: Rastreo satelital y mapa interactivo.
          Es el componente con mayor carga lógica (Client Component). */}
      <IssSection />

      {/* 3. INFORMACIÓN COMPLEMENTARIA: Datos extra sobre la misión o la estación. */}
      <DataSection />

      {/* 4. CIERRE: Enlaces, redes y créditos del proyecto. */}
      <Footer />
    </>
  );
}
