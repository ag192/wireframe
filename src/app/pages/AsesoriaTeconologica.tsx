import { Lightbulb, Users, CheckCircle, Calendar } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function AsesoriaTeconologica() {
  const services = [
    {
      title: "Diagnóstico Digital",
      description: "Evaluamos el nivel de digitalización de tu negocio agrícola",
      duration: "2 horas",
      icon: Lightbulb
    },
    {
      title: "Plan de Transformación Digital",
      description: "Diseñamos un plan personalizado según tus necesidades",
      duration: "4 semanas",
      icon: CheckCircle
    },
    {
      title: "Implementación Asistida",
      description: "Te acompañamos paso a paso en la adopción de herramientas",
      duration: "8-12 semanas",
      icon: Users
    },
    {
      title: "Seguimiento Continuo",
      description: "Soporte técnico y monitoreo de resultados",
      duration: "Permanente",
      icon: Calendar
    }
  ];

  const benefits = [
    "Aumento de productividad hasta un 40%",
    "Reducción de costos operativos",
    "Mejor toma de decisiones basada en datos",
    "Acceso a nuevos mercados digitales",
    "Optimización de recursos",
    "Mejora en la trazabilidad de productos"
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="mb-4">Asesoría Tecnológica</h1>
        <p className="text-[#6a6a67]">
          Acompañamiento personalizado para integrar tecnología digital en tu producción agrícola.
        </p>
      </div>

      {/* Hero Section */}
      <div className="relative bg-[#c8c8bf] rounded-lg overflow-hidden mb-8">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1580982338091-2e635b5759a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ3JpY3VsdHVyZSUyMGZhcm0lMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc3NjI4ODg2NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Tecnología Agrícola"
            className="w-full h-full object-cover opacity-30"
          />
        </div>
        <div className="relative z-10 p-8">
          <h2 className="mb-4">Moderniza tu Producción Agrícola</h2>
          <p className="text-[#4a4a47] mb-6 max-w-2xl">
            Nuestros asesores expertos te guían en la adopción de tecnologías digitales 
            adaptadas a las necesidades específicas de tu cultivo y región.
          </p>
          <button className="bg-[#4a4a47] text-white px-6 py-3 rounded hover:bg-[#6a6a67] transition-colors">
            Solicitar Asesoría Gratuita
          </button>
        </div>
      </div>

      {/* Services */}
      <div className="mb-8">
        <h2 className="mb-6">Nuestros Servicios</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div key={index} className="bg-[#e8e8df] rounded-lg p-6">
                <div className="flex items-start gap-4">
                  <div className="bg-[#8a8a7f] text-white p-3 rounded-lg flex-shrink-0">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg mb-2">{service.title}</h3>
                    <p className="text-sm text-[#6a6a67] mb-3">{service.description}</p>
                    <div className="flex items-center gap-2 text-xs text-[#6a6a67]">
                      <Calendar className="w-4 h-4" />
                      <span>Duración: {service.duration}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Process */}
      <div className="bg-[#e8e8df] rounded-lg p-8 mb-8">
        <h2 className="mb-6">Cómo Funciona</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="bg-[#8a8a7f] text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 text-xl">
              1
            </div>
            <h3 className="text-sm mb-2">Contacto Inicial</h3>
            <p className="text-xs text-[#6a6a67]">Agenda una llamada con nuestro equipo</p>
          </div>
          <div className="text-center">
            <div className="bg-[#8a8a7f] text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 text-xl">
              2
            </div>
            <h3 className="text-sm mb-2">Diagnóstico</h3>
            <p className="text-xs text-[#6a6a67]">Evaluamos tus necesidades específicas</p>
          </div>
          <div className="text-center">
            <div className="bg-[#8a8a7f] text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 text-xl">
              3
            </div>
            <h3 className="text-sm mb-2">Plan Personalizado</h3>
            <p className="text-xs text-[#6a6a67]">Diseñamos tu ruta de digitalización</p>
          </div>
          <div className="text-center">
            <div className="bg-[#8a8a7f] text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 text-xl">
              4
            </div>
            <h3 className="text-sm mb-2">Implementación</h3>
            <p className="text-xs text-[#6a6a67]">Te acompañamos en cada paso</p>
          </div>
        </div>
      </div>

      {/* Benefits */}
      <div className="mb-8">
        <h2 className="mb-6">Beneficios de la Transformación Digital</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex items-start gap-3 bg-[#e8e8df] rounded-lg p-4">
              <CheckCircle className="w-5 h-5 text-[#6a6a67] flex-shrink-0 mt-0.5" />
              <span className="text-sm">{benefit}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonial */}
      <div className="bg-[#8a8a7f] text-white rounded-lg p-8">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-lg mb-4 italic">
            "Gracias a la asesoría de AgroConecta, pudimos implementar un sistema de monitoreo 
            que aumentó nuestra productividad en un 35%. El acompañamiento fue clave para el éxito."
          </p>
          <div className="text-sm opacity-90">
            - Carlos Martínez, Finca El Progreso
          </div>
        </div>
      </div>
    </div>
  );
}
