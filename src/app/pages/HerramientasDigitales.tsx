import { Smartphone, Laptop, Cloud, Database, Download, Zap } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function HerramientasDigitales() {
  const tools = [
    {
      name: "AgroConecta App",
      category: "Aplicación Móvil",
      description: "Gestiona tu finca desde tu celular. Disponible para Android y iOS.",
      icon: Smartphone,
      features: ["Registro de actividades", "Alertas y notificaciones", "Modo offline"],
      platform: "Android / iOS"
    },
    {
      name: "Panel de Control Web",
      category: "Plataforma Web",
      description: "Accede a reportes detallados y análisis desde tu computadora.",
      icon: Laptop,
      features: ["Reportes avanzados", "Exportar datos", "Múltiples usuarios"],
      platform: "Navegador Web"
    },
    {
      name: "Sistema de Monitoreo Climático",
      category: "IoT",
      description: "Sensores inteligentes para monitorear condiciones de tu cultivo.",
      icon: Cloud,
      features: ["Temperatura y humedad", "Alertas automáticas", "Histórico de datos"],
      platform: "Hardware + Software"
    },
    {
      name: "Base de Datos Agrícola",
      category: "Información",
      description: "Catálogo completo de cultivos, plagas y tratamientos.",
      icon: Database,
      features: ["Fichas técnicas", "Videos tutoriales", "Actualización constante"],
      platform: "Web / App"
    }
  ];

  const integrations = [
    { name: "WhatsApp Business", description: "Atención al cliente y soporte" },
    { name: "Facebook & Instagram", description: "Promoción de productos" },
    { name: "Google Maps", description: "Geolocalización de fincas" },
    { name: "Clima API", description: "Pronósticos meteorológicos" },
    { name: "Pasarelas de Pago", description: "Cobros digitales" },
    { name: "Exportar Excel/PDF", description: "Reportes descargables" }
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="mb-4">Herramientas Digitales</h1>
        <p className="text-[#6a6a67]">
          Descubre el ecosistema completo de soluciones tecnológicas para modernizar tu producción agrícola.
        </p>
      </div>

      {/* Hero Section */}
      <div className="relative bg-[#c8c8bf] rounded-lg overflow-hidden mb-8">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1761839257144-297ce252742e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwdG9vbHMlMjBhZ3JpY3VsdHVyZXxlbnwxfHx8fDE3NzYyODg4NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Herramientas Digitales"
            className="w-full h-full object-cover opacity-30"
          />
        </div>
        <div className="relative z-10 p-8">
          <h2 className="mb-4">Tecnología al servicio del campo</h2>
          <p className="text-[#4a4a47] mb-6 max-w-2xl">
            Un conjunto integrado de herramientas diseñadas para facilitar cada aspecto 
            de tu trabajo agrícola, desde la siembra hasta la venta.
          </p>
          <button className="bg-[#4a4a47] text-white px-6 py-3 rounded hover:bg-[#6a6a67] transition-colors">
            Explorar Herramientas
          </button>
        </div>
      </div>

      {/* Main Tools */}
      <div className="mb-8">
        <h2 className="mb-6">Nuestras Herramientas</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {tools.map((tool, index) => {
            const Icon = tool.icon;
            return (
              <div key={index} className="bg-[#e8e8df] rounded-lg p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4 mb-4">
                  <div className="bg-[#8a8a7f] text-white p-4 rounded-lg flex-shrink-0">
                    <Icon className="w-8 h-8" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg">{tool.name}</h3>
                      <span className="text-xs bg-[#c8c8bf] px-2 py-1 rounded">{tool.category}</span>
                    </div>
                    <p className="text-sm text-[#6a6a67] mb-3">{tool.description}</p>
                    <div className="text-xs text-[#6a6a67] mb-3">
                      <strong>Plataforma:</strong> {tool.platform}
                    </div>
                  </div>
                </div>
                <div className="border-t border-[#c8c8bf] pt-3">
                  <div className="text-xs mb-2">Características principales:</div>
                  <ul className="space-y-1">
                    {tool.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs text-[#6a6a67]">
                        <Zap className="w-3 h-3 text-[#8a8a7f]" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <button className="w-full mt-4 bg-[#4a4a47] text-white py-2 rounded text-sm hover:bg-[#6a6a67] transition-colors">
                  Más información
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Integrations */}
      <div className="bg-[#e8e8df] rounded-lg p-8 mb-8">
        <h2 className="mb-6">Integraciones y Compatibilidad</h2>
        <p className="text-sm text-[#6a6a67] mb-6">
          Nuestras herramientas se integran perfectamente con las plataformas que ya usas:
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {integrations.map((integration, index) => (
            <div key={index} className="bg-white rounded-lg p-4 text-center">
              <div className="text-sm mb-1">{integration.name}</div>
              <div className="text-xs text-[#6a6a67]">{integration.description}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Download Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-[#8a8a7f] text-white rounded-lg p-8">
          <Smartphone className="w-12 h-12 mb-4" />
          <h3 className="text-xl mb-3">Descarga la App</h3>
          <p className="text-sm opacity-90 mb-6">
            Lleva AgroConecta en tu bolsillo. Disponible para Android e iOS.
          </p>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 bg-white text-[#4a4a47] px-4 py-2 rounded text-sm hover:bg-[#e8e8df] transition-colors">
              <Download className="w-4 h-4" />
              Google Play
            </button>
            <button className="flex items-center gap-2 bg-white text-[#4a4a47] px-4 py-2 rounded text-sm hover:bg-[#e8e8df] transition-colors">
              <Download className="w-4 h-4" />
              App Store
            </button>
          </div>
        </div>

        <div className="bg-[#4a4a47] text-white rounded-lg p-8">
          <Laptop className="w-12 h-12 mb-4" />
          <h3 className="text-xl mb-3">Acceso Web</h3>
          <p className="text-sm opacity-90 mb-6">
            Usa la plataforma completa desde cualquier navegador web.
          </p>
          <button className="bg-white text-[#4a4a47] px-6 py-2 rounded hover:bg-[#e8e8df] transition-colors">
            Ingresar a la Plataforma
          </button>
        </div>
      </div>

      {/* Requirements */}
      <div className="bg-[#e8e8df] rounded-lg p-6">
        <h3 className="text-lg mb-4">Requisitos Mínimos</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          <div>
            <h4 className="mb-3">Aplicación Móvil:</h4>
            <ul className="space-y-2 text-[#6a6a67]">
              <li>• Android 8.0 o superior / iOS 13 o superior</li>
              <li>• 50 MB de espacio disponible</li>
              <li>• Conexión a internet (funciones offline disponibles)</li>
              <li>• Cámara para registro fotográfico</li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3">Plataforma Web:</h4>
            <ul className="space-y-2 text-[#6a6a67]">
              <li>• Navegador moderno (Chrome, Firefox, Safari, Edge)</li>
              <li>• Conexión a internet estable</li>
              <li>• Resolución mínima 1024x768</li>
              <li>• JavaScript habilitado</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
