import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Inicio } from "./pages/Inicio";
import { CapacitacionDigital } from "./pages/CapacitacionDigital";
import { MarketplaceAgricola } from "./pages/MarketplaceAgricola";
import { AsesoriaTeconologica } from "./pages/AsesoriaTeconologica";
import { GestionCultivos } from "./pages/GestionCultivos";
import { AlianzasConvenios } from "./pages/AlianzasConvenios";
import { HerramientasDigitales } from "./pages/HerramientasDigitales";
import { ContactoSoporte } from "./pages/ContactoSoporte";
import { Nosotros } from "./pages/Nosotros";
import { Productos } from "./pages/Productos";
import { Noticias } from "./pages/Noticias";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Inicio },
      { path: "capacitacion-digital", Component: CapacitacionDigital },
      { path: "marketplace-agricola", Component: MarketplaceAgricola },
      { path: "asesoria-tecnologica", Component: AsesoriaTeconologica },
      { path: "gestion-cultivos", Component: GestionCultivos },
      { path: "alianzas-convenios", Component: AlianzasConvenios },
      { path: "herramientas-digitales", Component: HerramientasDigitales },
      { path: "contacto-soporte", Component: ContactoSoporte },
      { path: "nosotros", Component: Nosotros },
      { path: "productos", Component: Productos },
      { path: "noticias", Component: Noticias },
    ],
  },
]);