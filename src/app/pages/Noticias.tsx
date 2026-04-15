import { Calendar, Tag, ArrowRight } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function Noticias() {
  const featuredNews = {
    title: "Taller de WhatsApp Business - Abril 2026",
    date: "15 de Abril, 2026",
    category: "Capacitación",
    excerpt: "Aprende a usar WhatsApp Business para vender tus productos agrícolas directamente a tus clientes. Cupos limitados.",
    image: "https://images.unsplash.com/photo-1563912693635-bbffdd178334?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXJtZXIlMjB1c2luZyUyMHNtYXJ0cGhvbmUlMjBmaWVsZHxlbnwxfHx8fDE3NzYyODg4NjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  };

  const newsItems = [
    {
      title: "Convenio con la Alcaldía de Montería",
      date: "10 de Abril, 2026",
      category: "Alianzas",
      excerpt: "Nueva alianza para capacitar a 500 agricultores del municipio en herramientas digitales",
      image: "https://images.unsplash.com/photo-1580982338091-2e635b5759a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ3JpY3VsdHVyZSUyMGZhcm0lMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc3NjI4ODg2NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      title: "Lanzamiento de nuevas herramientas de análisis",
      date: "5 de Abril, 2026",
      category: "Tecnología",
      excerpt: "Ahora puedes obtener reportes predictivos sobre tus cultivos usando inteligencia artificial",
      image: "https://images.unsplash.com/photo-1758414089320-dac72d347fca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcm9wJTIwbWFuYWdlbWVudCUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzc2Mjg4ODY1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      title: "Historia de éxito: Don Pedro duplica su producción",
      date: "1 de Abril, 2026",
      category: "Casos de Éxito",
      excerpt: "Agricultor de Cereté logra duplicar su producción de maíz usando nuestras herramientas",
      image: "https://images.unsplash.com/photo-1708771641703-0df3d179cec3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ3JpY3VsdHVyYWwlMjBtYXJrZXRwbGFjZSUyMHZlZ2V0YWJsZXN8ZW58MXx8fHwxNzc2Mjg4ODY1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      title: "Webinar gratuito: Gestión digital de cultivos",
      date: "28 de Marzo, 2026",
      category: "Eventos",
      excerpt: "Únete a nuestro próximo webinar sobre cómo optimizar la gestión de tus cultivos",
      image: "https://images.unsplash.com/photo-1761839257144-297ce252742e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwdG9vbHMlMjBhZ3JpY3VsdHVyZXxlbnwxfHx8fDE3NzYyODg4NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      title: "Nuevas alianzas con cooperativas agrícolas",
      date: "20 de Marzo, 2026",
      category: "Alianzas",
      excerpt: "Firmamos convenios con 5 cooperativas de la región para expandir nuestros servicios",
      image: "https://images.unsplash.com/photo-1758524056796-491c017ec37a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwcHJvZmVzc2lvbmFsJTIwYWdyaWN1bHR1cmV8ZW58MXx8fHwxNzc2Mjg4ODY2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      title: "Actualización de la app móvil v2.0",
      date: "15 de Marzo, 2026",
      category: "Tecnología",
      excerpt: "Nueva versión con mejor interfaz y nuevas funcionalidades para gestión de inventarios",
      image: "https://images.unsplash.com/photo-1580982338091-2e635b5759a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ3JpY3VsdHVyZSUyMGZhcm0lMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc3NjI4ODg2NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    }
  ];

  const categories = [
    "Todas",
    "Capacitación",
    "Alianzas",
    "Tecnología",
    "Eventos",
    "Casos de Éxito"
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="mb-4">Noticias y Eventos</h1>
        <p className="text-[#6a6a67]">
          Mantente informado sobre las últimas novedades, eventos y casos de éxito de AgroConecta.
        </p>
      </div>

      {/* Featured News */}
      <div className="bg-[#c8c8bf] rounded-lg overflow-hidden mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="h-80 bg-[#8a8a7f]">
            <ImageWithFallback
              src={featuredNews.image}
              alt={featuredNews.title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-8 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-4">
              <span className="bg-[#8a8a7f] text-white text-xs px-3 py-1 rounded">
                {featuredNews.category}
              </span>
              <span className="text-xs text-[#6a6a67] flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {featuredNews.date}
              </span>
            </div>
            <h2 className="text-2xl mb-4">{featuredNews.title}</h2>
            <p className="text-[#6a6a67] mb-6">{featuredNews.excerpt}</p>
            <button className="bg-[#4a4a47] text-white px-6 py-3 rounded hover:bg-[#6a6a67] transition-colors flex items-center gap-2 self-start">
              Leer más
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Categories Filter */}
      <div className="mb-8">
        <div className="flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              className="px-4 py-2 bg-[#e8e8df] rounded-full text-sm hover:bg-[#c8c8bf] transition-colors"
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* News Grid */}
      <div className="mb-8">
        <h2 className="mb-6">Últimas Noticias</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {newsItems.map((news, index) => (
            <div key={index} className="bg-[#e8e8df] rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-[#c8c8bf] overflow-hidden">
                <ImageWithFallback
                  src={news.image}
                  alt={news.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="bg-[#8a8a7f] text-white text-xs px-2 py-1 rounded flex items-center gap-1">
                    <Tag className="w-3 h-3" />
                    {news.category}
                  </span>
                  <span className="text-xs text-[#6a6a67] flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {news.date}
                  </span>
                </div>
                <h3 className="text-lg mb-2">{news.title}</h3>
                <p className="text-sm text-[#6a6a67] mb-4">{news.excerpt}</p>
                <button className="text-sm text-[#4a4a47] hover:underline flex items-center gap-1">
                  Leer más
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Newsletter Subscription */}
      <div className="bg-[#8a8a7f] text-white rounded-lg p-8">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="mb-4">Suscríbete a nuestro boletín</h2>
          <p className="mb-6 opacity-90">
            Recibe las últimas noticias, eventos y consejos directamente en tu correo
          </p>
          <div className="flex gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Tu correo electrónico"
              className="flex-1 px-4 py-3 rounded text-[#4a4a47]"
            />
            <button className="bg-[#4a4a47] text-white px-6 py-3 rounded hover:bg-[#6a6a67] transition-colors">
              Suscribirse
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
