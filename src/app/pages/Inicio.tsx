import { Search, ChevronRight } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Link } from "react-router";

export function Inicio() {
  const featuredProducts = [
    {
      title: "Aprender a vender tus productos en Facebook, Instagram o whatsapp business",
      category: "CURSO: REDES SOCIALES",
      image: "https://images.unsplash.com/photo-1563912693635-bbffdd178334?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXJtZXIlMjB1c2luZyUyMHNtYXJ0cGhvbmUlMjBmaWVsZHxlbnwxfHx8fDE3NzYyODg4NjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      link: "/capacitacion-digital"
    },
    {
      title: "Acompañamiento personalizado para adopción de herramientas digitales",
      category: "ASESORÍA TECNOLÓGICA",
      image: "https://images.unsplash.com/photo-1580982338091-2e635b5759a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ3JpY3VsdHVyZSUyMGZhcm0lMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc3NjI4ODg2NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      link: "/asesoria-tecnologica"
    },
    {
      title: "Herramientas digitales para planificar y monitorear tus cultivos",
      category: "GESTIÓN DE CULTIVOS",
      image: "https://images.unsplash.com/photo-1758414089320-dac72d347fca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcm9wJTIwbWFuYWdlbWVudCUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzc2Mjg4ODY1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      link: "/gestion-cultivos"
    },
    {
      title: "Plataforma para venta directa de productos",
      category: "MARKETPLACE RURAL",
      image: "https://images.unsplash.com/photo-1708771641703-0df3d179cec3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ3JpY3VsdHVyYWwlMjBtYXJrZXRwbGFjZSUyMHZlZ2V0YWJsZXN8ZW58MXx8fHwxNzc2Mjg4ODY1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      link: "/marketplace-agricola"
    }
  ];

  const news = [
    { title: "Taller de whatsapp business- Abril 2026" },
    { title: "Convenio con la alcaldía de montería" }
  ];

  return (
    <div className="flex gap-6">
      <div className="flex-1">
        {/* Hero Banner */}
        <div className="bg-[#c8c8bf] rounded-lg mb-6 relative overflow-hidden" style={{ height: "300px" }}>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-xs text-[#6a6a67] mb-2">BANNER PRINCIPAL: AGRICULTORES CONECTADOS</div>
              <div className="w-12 h-12 mx-auto border-2 border-[#8a8a7f] rounded transform rotate-45"></div>
            </div>
          </div>
        </div>

        {/* Featured Products */}
        <div className="mb-8">
          <h2 className="mb-6">Productos Destacados</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredProducts.map((product, index) => (
              <Link 
                key={index} 
                to={product.link}
                className="block bg-[#e8e8df] rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="relative h-48 bg-[#d0d0c7] flex items-center justify-center">
                  <ImageWithFallback
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-[#8a8a7f] text-white px-3 py-1 text-xs rounded">
                    {product.category}
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-sm text-[#4a4a47]">{product.title}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Right Sidebar */}
      <aside className="hidden xl:block w-80 flex-shrink-0">
        {/* Search */}
        <div className="bg-[#e8e8df] rounded-lg p-4 mb-4">
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Buscar..."
              className="flex-1 px-3 py-2 bg-white border border-[#c8c8bf] rounded text-sm"
            />
            <button className="px-4 py-2 bg-[#8a8a7f] text-white rounded text-sm hover:bg-[#6a6a67]">
              BUSCAR
            </button>
          </div>
        </div>

        {/* Quienes Somos */}
        <div className="bg-[#e8e8df] rounded-lg p-4 mb-4">
          <h3 className="text-sm mb-3">QUIENES SOMOS</h3>
          <div className="flex gap-2">
            <ChevronRight className="w-4 h-4 text-[#6a6a67]" />
            <ChevronRight className="w-4 h-4 text-[#6a6a67]" />
            <ChevronRight className="w-4 h-4 text-[#6a6a67]" />
          </div>
        </div>

        {/* Foto del Equipo */}
        <div className="bg-[#e8e8df] rounded-lg p-4 mb-4">
          <h3 className="text-sm mb-3">FOTO DEL EQUIPO</h3>
          <div className="bg-[#d0d0c7] rounded h-32 flex items-center justify-center">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1758524056796-491c017ec37a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwcHJvZmVzc2lvbmFsJTIwYWdyaWN1bHR1cmV8ZW58MXx8fHwxNzc2Mjg4ODY2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Equipo"
              className="w-full h-full object-cover rounded"
            />
          </div>
        </div>

        {/* Iniciativa Social */}
        <div className="bg-[#e8e8df] rounded-lg p-4 mb-4">
          <h3 className="text-sm mb-2">INICIATIVA SOCIAL-TECNOLÓGICA DE LA UNIVERSIDAD DEL SINÚ, MONTERÍA, CÓRDOBA.</h3>
        </div>

        {/* Últimas Noticias */}
        <div className="bg-[#e8e8df] rounded-lg p-4 mb-4">
          <h3 className="text-sm mb-3">ÚLTIMAS NOTICIAS</h3>
          <div className="space-y-2">
            {news.map((item, index) => (
              <div key={index} className="text-xs text-[#4a4a47] py-2 border-b border-[#c8c8bf] last:border-0">
                {item.title}
              </div>
            ))}
          </div>
        </div>

        {/* Contacto */}
        <div className="bg-[#e8e8df] rounded-lg p-4">
          <h3 className="text-sm mb-3">CONTÁCTANOS</h3>
          <p className="text-xs mb-2">+57 2341341431</p>
          <p className="text-xs">Agro Conecta, Siempre listos para atenderte</p>
        </div>
      </aside>
    </div>
  );
}
