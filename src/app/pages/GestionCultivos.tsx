import { Sprout, Cloud, BarChart3, MapPin, AlertCircle, Calendar } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function GestionCultivos() {
  const tools = [
    {
      title: "Monitoreo de Cultivos",
      description: "Registra el desarrollo de tus cultivos y recibe alertas importantes",
      icon: Sprout,
      features: ["Registro de crecimiento", "Fotos del cultivo", "Historial completo"]
    },
    {
      title: "Clima y Pronóstico",
      description: "Información meteorológica en tiempo real para tu finca",
      icon: Cloud,
      features: ["Pronóstico 7 días", "Alertas climáticas", "Historial de lluvia"]
    },
    {
      title: "Control de Plagas",
      description: "Identifica y controla plagas y enfermedades",
      icon: AlertCircle,
      features: ["Biblioteca de plagas", "Tratamientos recomendados", "Registro de aplicaciones"]
    },
    {
      title: "Análisis de Producción",
      description: "Estadísticas y reportes de tu producción",
      icon: BarChart3,
      features: ["Gráficas de rendimiento", "Costos vs. ingresos", "Proyecciones"]
    },
    {
      title: "Mapeo de Lotes",
      description: "Organiza y visualiza tus áreas de cultivo",
      icon: MapPin,
      features: ["Mapa interactivo", "Áreas por cultivo", "Rotación de cultivos"]
    },
    {
      title: "Planificación",
      description: "Calendario agrícola personalizado",
      icon: Calendar,
      features: ["Siembra y cosecha", "Tareas programadas", "Recordatorios"]
    }
  ];

  const metrics = [
    { label: "Agricultores Activos", value: "1,250+", icon: Sprout },
    { label: "Hectáreas Monitoreadas", value: "8,500+", icon: MapPin },
    { label: "Reportes Generados", value: "15,000+", icon: BarChart3 }
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="mb-4">Gestión de Cultivos</h1>
        <p className="text-[#6a6a67]">
          Herramientas digitales para planificar, monitorear y optimizar tu producción agrícola.
        </p>
      </div>

      {/* Hero Section */}
      <div className="relative bg-[#c8c8bf] rounded-lg overflow-hidden mb-8">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1758414089320-dac72d347fca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcm9wJTIwbWFuYWdlbWVudCUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzc2Mjg4ODY1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Gestión de Cultivos"
            className="w-full h-full object-cover opacity-30"
          />
        </div>
        <div className="relative z-10 p-8">
          <h2 className="mb-4">Toma el control de tu producción</h2>
          <p className="text-[#4a4a47] mb-6 max-w-2xl">
            Con nuestras herramientas digitales, lleva un registro detallado de todos tus cultivos, 
            toma decisiones informadas y maximiza tus rendimientos.
          </p>
          <button className="bg-[#4a4a47] text-white px-6 py-3 rounded hover:bg-[#6a6a67] transition-colors">
            Comenzar Ahora
          </button>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <div key={index} className="bg-[#e8e8df] rounded-lg p-6 text-center">
              <Icon className="w-10 h-10 mx-auto mb-3 text-[#6a6a67]" />
              <div className="text-2xl mb-1">{metric.value}</div>
              <div className="text-sm text-[#6a6a67]">{metric.label}</div>
            </div>
          );
        })}
      </div>

      {/* Tools */}
      <div className="mb-8">
        <h2 className="mb-6">Herramientas Disponibles</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool, index) => {
            const Icon = tool.icon;
            return (
              <div key={index} className="bg-[#e8e8df] rounded-lg p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-[#8a8a7f] text-white p-3 rounded-lg">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg">{tool.title}</h3>
                </div>
                <p className="text-sm text-[#6a6a67] mb-4">{tool.description}</p>
                <ul className="space-y-2">
                  {tool.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-xs text-[#6a6a67]">
                      <div className="w-1.5 h-1.5 bg-[#8a8a7f] rounded-full"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-[#e8e8df] rounded-lg p-8 mb-8">
        <h2 className="mb-6 text-center">¿Por qué usar nuestro sistema?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-lg mb-4">Fácil de usar</h3>
            <p className="text-sm text-[#6a6a67] mb-4">
              Diseñado específicamente para agricultores, sin complicaciones técnicas. 
              Interfaz intuitiva y soporte en español.
            </p>
            <ul className="space-y-2 text-sm text-[#6a6a67]">
              <li className="flex items-start gap-2">
                <Sprout className="w-4 h-4 mt-1 flex-shrink-0" />
                <span>Sin necesidad de conocimientos técnicos avanzados</span>
              </li>
              <li className="flex items-start gap-2">
                <Sprout className="w-4 h-4 mt-1 flex-shrink-0" />
                <span>Funciona en celulares y computadoras</span>
              </li>
              <li className="flex items-start gap-2">
                <Sprout className="w-4 h-4 mt-1 flex-shrink-0" />
                <span>Capacitación incluida</span>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg mb-4">Resultados comprobados</h3>
            <p className="text-sm text-[#6a6a67] mb-4">
              Agricultores que usan nuestro sistema reportan mejoras significativas 
              en productividad y reducción de pérdidas.
            </p>
            <ul className="space-y-2 text-sm text-[#6a6a67]">
              <li className="flex items-start gap-2">
                <BarChart3 className="w-4 h-4 mt-1 flex-shrink-0" />
                <span>Aumento promedio del 25% en productividad</span>
              </li>
              <li className="flex items-start gap-2">
                <BarChart3 className="w-4 h-4 mt-1 flex-shrink-0" />
                <span>Reducción del 30% en pérdidas por plagas</span>
              </li>
              <li className="flex items-start gap-2">
                <BarChart3 className="w-4 h-4 mt-1 flex-shrink-0" />
                <span>Mejor planificación y uso de recursos</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-[#8a8a7f] text-white rounded-lg p-8 text-center">
        <h2 className="mb-4">Empieza a digitalizar tu producción hoy</h2>
        <p className="mb-6 opacity-90">
          Prueba gratuita por 30 días. Sin necesidad de tarjeta de crédito.
        </p>
        <button className="bg-white text-[#4a4a47] px-8 py-3 rounded hover:bg-[#e8e8df] transition-colors">
          Crear cuenta gratis
        </button>
      </div>
    </div>
  );
}
