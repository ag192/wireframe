import { Target, Eye, Heart, Users, Award, TrendingUp } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function Nosotros() {
  const values = [
    {
      icon: Heart,
      title: "Compromiso Social",
      description: "Trabajamos por el desarrollo de las comunidades rurales"
    },
    {
      icon: Users,
      title: "Inclusión",
      description: "Tecnología accesible para todos los agricultores"
    },
    {
      icon: Award,
      title: "Calidad",
      description: "Excelencia en cada servicio que ofrecemos"
    },
    {
      icon: TrendingUp,
      title: "Innovación",
      description: "Soluciones tecnológicas de vanguardia"
    }
  ];

  const team = [
    { name: "María Rodríguez", role: "Directora Ejecutiva" },
    { name: "Carlos Mendoza", role: "Coordinador de Tecnología" },
    { name: "Ana Gómez", role: "Líder de Capacitación" },
    { name: "Jorge Pérez", role: "Asesor Agrícola" }
  ];

  const achievements = [
    { number: "2,500+", label: "Agricultores Activos" },
    { number: "15,000", label: "Hectáreas Gestionadas" },
    { number: "350+", label: "Capacitaciones Realizadas" },
    { number: "95%", label: "Satisfacción de Usuarios" }
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="mb-4">Nosotros</h1>
        <p className="text-[#6a6a67]">
          Conoce más sobre AgroConecta Digital y nuestra misión de transformar la agricultura colombiana.
        </p>
      </div>

      {/* Hero Section */}
      <div className="relative bg-[#c8c8bf] rounded-lg overflow-hidden mb-8">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1758524056796-491c017ec37a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwcHJvZmVzc2lvbmFsJTIwYWdyaWN1bHR1cmV8ZW58MXx8fHwxNzc2Mjg4ODY2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Equipo AgroConecta"
            className="w-full h-full object-cover opacity-30"
          />
        </div>
        <div className="relative z-10 p-8">
          <h2 className="mb-4">Conectando el campo con la tecnología</h2>
          <p className="text-[#4a4a47] max-w-2xl">
            Somos una iniciativa social-tecnológica de la Universidad del Sinú, comprometida 
            con el desarrollo sostenible del sector agrícola en Córdoba y Colombia.
          </p>
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-[#e8e8df] rounded-lg p-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-[#8a8a7f] text-white p-3 rounded-lg">
              <Target className="w-8 h-8" />
            </div>
            <h2 className="text-xl">Nuestra Misión</h2>
          </div>
          <p className="text-[#6a6a67]">
            Facilitar el acceso a herramientas digitales y capacitación tecnológica para pequeños 
            y medianos agricultores, mejorando su productividad, rentabilidad y calidad de vida 
            a través de la innovación y el acompañamiento continuo.
          </p>
        </div>

        <div className="bg-[#e8e8df] rounded-lg p-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-[#8a8a7f] text-white p-3 rounded-lg">
              <Eye className="w-8 h-8" />
            </div>
            <h2 className="text-xl">Nuestra Visión</h2>
          </div>
          <p className="text-[#6a6a67]">
            Ser la plataforma líder en Colombia para la transformación digital del sector agrícola, 
            reconocida por su impacto social, innovación tecnológica y compromiso con el desarrollo 
            rural sostenible.
          </p>
        </div>
      </div>

      {/* Values */}
      <div className="mb-8">
        <h2 className="mb-6">Nuestros Valores</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <div key={index} className="bg-[#e8e8df] rounded-lg p-6 text-center">
                <div className="bg-[#8a8a7f] text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-lg mb-2">{value.title}</h3>
                <p className="text-sm text-[#6a6a67]">{value.description}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* History */}
      <div className="bg-[#e8e8df] rounded-lg p-8 mb-8">
        <h2 className="mb-6">Nuestra Historia</h2>
        <div className="space-y-4 text-[#6a6a67]">
          <p>
            AgroConecta Digital nació en 2025 como una iniciativa de la Universidad del Sinú en Montería, 
            Córdoba, con el objetivo de cerrar la brecha digital en el sector agrícola de la región.
          </p>
          <p>
            Reconociendo que muchos agricultores enfrentaban dificultades para acceder a tecnologías 
            modernas y capacitación digital, un grupo de profesores, estudiantes y expertos en agricultura 
            decidieron crear una plataforma integral que combinara herramientas tecnológicas con 
            acompañamiento personalizado.
          </p>
          <p>
            Desde entonces, hemos trabajado de la mano con pequeños y medianos productores, entidades 
            gubernamentales y organizaciones del sector, impactando positivamente en más de 2,500 familias 
            agrícolas y gestionando más de 15,000 hectáreas de cultivos.
          </p>
        </div>
      </div>

      {/* Achievements */}
      <div className="mb-8">
        <h2 className="mb-6 text-center">Nuestros Logros</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {achievements.map((achievement, index) => (
            <div key={index} className="bg-[#8a8a7f] text-white rounded-lg p-6 text-center">
              <div className="text-3xl mb-2">{achievement.number}</div>
              <div className="text-sm opacity-90">{achievement.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Team */}
      <div className="mb-8">
        <h2 className="mb-6">Nuestro Equipo</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, index) => (
            <div key={index} className="bg-[#e8e8df] rounded-lg overflow-hidden">
              <div className="h-48 bg-[#c8c8bf] flex items-center justify-center">
                <Users className="w-16 h-16 text-[#6a6a67]" />
              </div>
              <div className="p-4 text-center">
                <h3 className="text-lg mb-1">{member.name}</h3>
                <p className="text-sm text-[#6a6a67]">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Partnership */}
      <div className="bg-[#c8c8bf] rounded-lg p-8 text-center">
        <h2 className="mb-4">Iniciativa Social-Tecnológica</h2>
        <p className="text-[#4a4a47] mb-6 max-w-3xl mx-auto">
          AgroConecta es una iniciativa de la Universidad del Sinú, Montería, Córdoba, 
          comprometida con el desarrollo social y económico de las comunidades rurales 
          a través de la innovación tecnológica.
        </p>
        <div className="flex items-center justify-center gap-8 flex-wrap">
          <div className="text-sm">
            <strong>Universidad del Sinú</strong>
            <div className="text-xs text-[#6a6a67]">Montería, Córdoba</div>
          </div>
        </div>
      </div>
    </div>
  );
}
