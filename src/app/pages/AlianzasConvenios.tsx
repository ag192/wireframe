import { Handshake, Building2, Award, Users, CheckCircle } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function AlianzasConvenios() {
  const partners = [
    {
      name: "Universidad del Sinú",
      type: "Institución Educativa",
      description: "Iniciativa social-tecnológica para el desarrollo agrícola regional",
      logo: Building2
    },
    {
      name: "Alcaldía de Montería",
      type: "Gobierno Local",
      description: "Programa de modernización agrícola para pequeños productores",
      logo: Building2
    },
    {
      name: "SENA",
      type: "Formación Técnica",
      description: "Capacitación en tecnologías agrícolas y emprendimiento rural",
      logo: Building2
    },
    {
      name: "Fedegan",
      type: "Gremio Ganadero",
      description: "Apoyo técnico y comercial para productores ganaderos",
      logo: Building2
    }
  ];

  const benefits = [
    {
      title: "Acceso a Capacitación",
      description: "Programas formativos gratuitos para nuestros usuarios",
      icon: Award
    },
    {
      title: "Financiación Especial",
      description: "Líneas de crédito y subsidios para inversión tecnológica",
      icon: Handshake
    },
    {
      title: "Asistencia Técnica",
      description: "Expertos disponibles para resolver tus dudas",
      icon: Users
    },
    {
      title: "Certificaciones",
      description: "Validación de buenas prácticas agrícolas",
      icon: CheckCircle
    }
  ];

  const activeConvenios = [
    {
      title: "Convenio con la Alcaldía de Montería",
      date: "Enero 2026",
      description: "Modernización digital de 500 pequeños productores del municipio",
      status: "Activo"
    },
    {
      title: "Alianza Universidad del Sinú",
      date: "Marzo 2025",
      description: "Programa de investigación y desarrollo tecnológico agrícola",
      status: "Activo"
    },
    {
      title: "Programa SENA - AgroTech",
      date: "Febrero 2026",
      description: "Capacitación técnica en herramientas digitales para agricultura",
      status: "Activo"
    }
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="mb-4">Alianzas y Convenios</h1>
        <p className="text-[#6a6a67]">
          Trabajamos con instituciones públicas y privadas para fortalecer el sector agrícola de nuestra región.
        </p>
      </div>

      {/* Hero Section */}
      <div className="bg-[#8a8a7f] text-white rounded-lg p-8 mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="mb-4">Construyendo el futuro agrícola juntos</h2>
            <p className="mb-6 opacity-90 max-w-2xl">
              Nuestras alianzas estratégicas nos permiten ofrecer mejores servicios y 
              oportunidades para los agricultores de Córdoba y toda Colombia.
            </p>
            <button className="bg-white text-[#4a4a47] px-6 py-3 rounded hover:bg-[#e8e8df] transition-colors">
              Conocer más
            </button>
          </div>
          <Handshake className="w-24 h-24 opacity-20" />
        </div>
      </div>

      {/* Partners */}
      <div className="mb-8">
        <h2 className="mb-6">Nuestros Aliados</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {partners.map((partner, index) => {
            const Logo = partner.logo;
            return (
              <div key={index} className="bg-[#e8e8df] rounded-lg p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="bg-[#8a8a7f] text-white p-4 rounded-lg flex-shrink-0">
                    <Logo className="w-8 h-8" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg mb-1">{partner.name}</h3>
                    <div className="text-xs text-[#6a6a67] mb-3 bg-[#c8c8bf] inline-block px-2 py-1 rounded">
                      {partner.type}
                    </div>
                    <p className="text-sm text-[#6a6a67]">{partner.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Benefits */}
      <div className="bg-[#e8e8df] rounded-lg p-8 mb-8">
        <h2 className="mb-6">Beneficios para Usuarios</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div key={index} className="text-center">
                <div className="bg-[#8a8a7f] text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-sm mb-2">{benefit.title}</h3>
                <p className="text-xs text-[#6a6a67]">{benefit.description}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Active Convenios */}
      <div className="mb-8">
        <h2 className="mb-6">Convenios Activos</h2>
        <div className="space-y-4">
          {activeConvenios.map((convenio, index) => (
            <div key={index} className="bg-[#e8e8df] rounded-lg p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg">{convenio.title}</h3>
                    <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">
                      {convenio.status}
                    </span>
                  </div>
                  <p className="text-xs text-[#6a6a67] mb-3">{convenio.date}</p>
                  <p className="text-sm text-[#6a6a67]">{convenio.description}</p>
                </div>
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 ml-4" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-[#e8e8df] rounded-lg p-6 text-center">
          <div className="text-3xl mb-2">12+</div>
          <div className="text-sm text-[#6a6a67]">Alianzas Estratégicas</div>
        </div>
        <div className="bg-[#e8e8df] rounded-lg p-6 text-center">
          <div className="text-3xl mb-2">2,500+</div>
          <div className="text-sm text-[#6a6a67]">Agricultores Beneficiados</div>
        </div>
        <div className="bg-[#e8e8df] rounded-lg p-6 text-center">
          <div className="text-3xl mb-2">$850M</div>
          <div className="text-sm text-[#6a6a67]">Inversión en Tecnología</div>
        </div>
      </div>

      {/* CTA for Partners */}
      <div className="bg-[#c8c8bf] rounded-lg p-8 text-center">
        <h2 className="mb-4">¿Quieres ser nuestro aliado?</h2>
        <p className="text-[#4a4a47] mb-6 max-w-2xl mx-auto">
          Si representas una institución interesada en apoyar el desarrollo tecnológico 
          del sector agrícola, contáctanos para explorar oportunidades de colaboración.
        </p>
        <button className="bg-[#4a4a47] text-white px-8 py-3 rounded hover:bg-[#6a6a67] transition-colors">
          Contactar para Alianzas
        </button>
      </div>
    </div>
  );
}
