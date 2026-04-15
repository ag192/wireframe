import { BookOpen, Video, Users, Award } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function CapacitacionDigital() {
  const courses = [
    {
      title: "Redes Sociales para Agricultores",
      description: "Aprende a vender tus productos en Facebook, Instagram y WhatsApp Business",
      duration: "4 semanas",
      level: "Básico",
      icon: Video
    },
    {
      title: "Marketing Digital Agrícola",
      description: "Estrategias de marketing digital específicas para el sector agrícola",
      duration: "6 semanas",
      level: "Intermedio",
      icon: Users
    },
    {
      title: "E-commerce para Productores",
      description: "Crea tu propia tienda online y vende directamente",
      duration: "8 semanas",
      level: "Avanzado",
      icon: BookOpen
    },
    {
      title: "Fotografía de Productos Agrícolas",
      description: "Técnicas para fotografiar tus productos y atraer más clientes",
      duration: "3 semanas",
      level: "Básico",
      icon: Award
    }
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="mb-4">Capacitación Digital</h1>
        <p className="text-[#6a6a67]">
          Desarrolla habilidades digitales para hacer crecer tu negocio agrícola. 
          Nuestros cursos están diseñados específicamente para agricultores y productores rurales.
        </p>
      </div>

      {/* Hero Section */}
      <div className="bg-[#c8c8bf] rounded-lg p-8 mb-8 relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="mb-4">Transforma tu negocio agrícola con tecnología digital</h2>
          <p className="text-[#4a4a47] mb-6">
            Capacitaciones prácticas y accesibles para llevar tu producción al siguiente nivel
          </p>
          <button className="bg-[#4a4a47] text-white px-6 py-3 rounded hover:bg-[#6a6a67] transition-colors">
            Ver todos los cursos
          </button>
        </div>
        <div className="absolute right-8 top-1/2 -translate-y-1/2 opacity-10">
          <BookOpen className="w-32 h-32" />
        </div>
      </div>

      {/* Courses Grid */}
      <div className="mb-8">
        <h2 className="mb-6">Cursos Disponibles</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {courses.map((course, index) => {
            const Icon = course.icon;
            return (
              <div key={index} className="bg-[#e8e8df] rounded-lg p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4 mb-4">
                  <div className="bg-[#8a8a7f] text-white p-3 rounded-lg">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg mb-2">{course.title}</h3>
                    <p className="text-sm text-[#6a6a67] mb-4">{course.description}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs text-[#6a6a67]">
                  <span>Duración: {course.duration}</span>
                  <span className="bg-[#c8c8bf] px-3 py-1 rounded">{course.level}</span>
                </div>
                <button className="w-full mt-4 bg-[#4a4a47] text-white py-2 rounded hover:bg-[#6a6a67] transition-colors text-sm">
                  Inscribirse
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Benefits Section */}
      <div className="bg-[#e8e8df] rounded-lg p-6">
        <h2 className="mb-6">Beneficios de Nuestros Cursos</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="bg-[#8a8a7f] text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
              <Video className="w-8 h-8" />
            </div>
            <h3 className="text-sm mb-2">100% Online</h3>
            <p className="text-xs text-[#6a6a67]">Aprende a tu propio ritmo desde cualquier lugar</p>
          </div>
          <div className="text-center">
            <div className="bg-[#8a8a7f] text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
              <Users className="w-8 h-8" />
            </div>
            <h3 className="text-sm mb-2">Soporte Personalizado</h3>
            <p className="text-xs text-[#6a6a67]">Acompañamiento continuo de nuestros instructores</p>
          </div>
          <div className="text-center">
            <div className="bg-[#8a8a7f] text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
              <Award className="w-8 h-8" />
            </div>
            <h3 className="text-sm mb-2">Certificación</h3>
            <p className="text-xs text-[#6a6a67]">Obtén un certificado al completar cada curso</p>
          </div>
        </div>
      </div>
    </div>
  );
}
