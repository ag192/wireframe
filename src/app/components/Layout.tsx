import { Link, Outlet, useLocation } from "react-router";
import { Search, Menu, User } from "lucide-react";

export function Layout() {
  const location = useLocation();

  const sidebarItems = [
    { path: "/capacitacion-digital", label: "CAPACITACIÓN DIGITAL" },
    { path: "/marketplace-agricola", label: "MARKETPLACE AGRÍCOLA" },
    { path: "/asesoria-tecnologica", label: "ASESORÍA TECNOLÓGICA" },
    { path: "/gestion-cultivos", label: "GESTIÓN DE CULTIVOS" },
    { path: "/alianzas-convenios", label: "ALIANZAS Y CONVENIOS" },
    { path: "/herramientas-digitales", label: "HERRAMIENTAS DIGITALES" },
    { path: "/contacto-soporte", label: "CONTACTO Y SOPORTE" },
  ];

  const navItems = [
    { path: "/", label: "Inicio" },
    { path: "/nosotros", label: "Nosotros" },
    { path: "/productos", label: "Productos" },
    { path: "/noticias", label: "Noticias" },
    { path: "/contacto-soporte", label: "Conectas" },
    { path: "/contacto-soporte", label: "Soporte" },
    { path: "/contacto-soporte", label: "Contact" },
  ];

  return (
    <div className="min-h-screen bg-[#f5f5f0]">
      {/* Header */}
      <header className="bg-[#4a4a47] text-white">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#8a8a7f] rounded-full flex items-center justify-center">
              <span className="text-xs">AC</span>
            </div>
            <span className="text-sm">AgroConecta</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.path + item.label}
                to={item.path}
                className="text-sm hover:text-[#a8a89f] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <Search className="w-5 h-5 cursor-pointer hover:text-[#a8a89f]" />
            <span className="text-sm hidden sm:inline">Horario</span>
            <User className="w-5 h-5 cursor-pointer hover:text-[#a8a89f]" />
            <Menu className="w-5 h-5 cursor-pointer md:hidden" />
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6 flex gap-6">
        {/* Sidebar */}
        <aside className="hidden lg:block w-64 flex-shrink-0">
          <nav className="bg-[#e8e8df] rounded-lg overflow-hidden">
            {sidebarItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`block px-4 py-3 text-xs border-b border-[#d0d0c7] hover:bg-[#d8d8cf] transition-colors ${
                  location.pathname === item.path ? "bg-[#c8c8bf]" : ""
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
