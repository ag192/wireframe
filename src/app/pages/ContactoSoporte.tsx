import { Mail, Phone, MessageCircle, MapPin, Clock, Send } from "lucide-react";
import { useState } from "react";

export function ContactoSoporte() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    alert("Mensaje enviado. Nos pondremos en contacto contigo pronto.");
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  const contactMethods = [
    {
      icon: Phone,
      title: "Teléfono",
      value: "+57 234 134 1431",
      description: "Lunes a Viernes, 8:00 AM - 6:00 PM"
    },
    {
      icon: MessageCircle,
      title: "WhatsApp",
      value: "+57 234 134 1431",
      description: "Respuesta en menos de 1 hora"
    },
    {
      icon: Mail,
      title: "Email",
      value: "contacto@agroconecta.com",
      description: "Respuesta en 24 horas"
    },
    {
      icon: MapPin,
      title: "Oficina",
      value: "Montería, Córdoba",
      description: "Universidad del Sinú"
    }
  ];

  const faqItems = [
    {
      question: "¿Cómo me registro en la plataforma?",
      answer: "Puedes registrarte haciendo clic en el botón 'Crear cuenta' en la página principal. Solo necesitas tu correo electrónico y número de celular."
    },
    {
      question: "¿Hay costo por usar las herramientas?",
      answer: "Ofrecemos un plan gratuito con funciones básicas. También tenemos planes premium con características avanzadas."
    },
    {
      question: "¿Puedo usar la plataforma sin internet?",
      answer: "Sí, nuestra aplicación móvil tiene modo offline que te permite registrar información que se sincroniza cuando tengas conexión."
    },
    {
      question: "¿Dan capacitación para usar las herramientas?",
      answer: "Sí, ofrecemos capacitaciones gratuitas presenciales y virtuales. Además, tenemos videotutoriales disponibles en la plataforma."
    },
    {
      question: "¿Cómo puedo vender mis productos en el marketplace?",
      answer: "Debes registrarte como vendedor, completar tu perfil y empezar a publicar tus productos. El proceso es guiado paso a paso."
    }
  ];

  const supportHours = [
    { day: "Lunes - Viernes", hours: "8:00 AM - 6:00 PM" },
    { day: "Sábados", hours: "9:00 AM - 2:00 PM" },
    { day: "Domingos y Festivos", hours: "Cerrado" }
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="mb-4">Contacto y Soporte</h1>
        <p className="text-[#6a6a67]">
          Estamos aquí para ayudarte. Contáctanos por el medio que prefieras.
        </p>
      </div>

      {/* Contact Methods */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {contactMethods.map((method, index) => {
          const Icon = method.icon;
          return (
            <div key={index} className="bg-[#e8e8df] rounded-lg p-6 text-center hover:shadow-lg transition-shadow">
              <div className="bg-[#8a8a7f] text-white w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon className="w-7 h-7" />
              </div>
              <h3 className="text-sm mb-2">{method.title}</h3>
              <div className="mb-2">{method.value}</div>
              <p className="text-xs text-[#6a6a67]">{method.description}</p>
            </div>
          );
        })}
      </div>

      {/* Contact Form & Hours */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Form */}
        <div className="lg:col-span-2 bg-[#e8e8df] rounded-lg p-8">
          <h2 className="mb-6">Envíanos un mensaje</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm mb-2">Nombre completo *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 bg-white border border-[#c8c8bf] rounded"
                />
              </div>
              <div>
                <label className="block text-sm mb-2">Email *</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2 bg-white border border-[#c8c8bf] rounded"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm mb-2">Teléfono</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-2 bg-white border border-[#c8c8bf] rounded"
                />
              </div>
              <div>
                <label className="block text-sm mb-2">Asunto *</label>
                <select
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-4 py-2 bg-white border border-[#c8c8bf] rounded"
                >
                  <option value="">Selecciona un tema</option>
                  <option value="soporte">Soporte Técnico</option>
                  <option value="ventas">Información de Ventas</option>
                  <option value="capacitacion">Capacitaciones</option>
                  <option value="alianzas">Alianzas y Convenios</option>
                  <option value="otro">Otro</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm mb-2">Mensaje *</label>
              <textarea
                required
                rows={6}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-2 bg-white border border-[#c8c8bf] rounded resize-none"
                placeholder="Describe tu consulta o problema..."
              />
            </div>
            <button
              type="submit"
              className="w-full bg-[#4a4a47] text-white py-3 rounded hover:bg-[#6a6a67] transition-colors flex items-center justify-center gap-2"
            >
              <Send className="w-5 h-5" />
              Enviar Mensaje
            </button>
          </form>
        </div>

        {/* Support Hours */}
        <div>
          <div className="bg-[#e8e8df] rounded-lg p-6 mb-6">
            <div className="flex items-center gap-2 mb-4">
              <Clock className="w-6 h-6 text-[#6a6a67]" />
              <h3 className="text-lg">Horario de Atención</h3>
            </div>
            <div className="space-y-3">
              {supportHours.map((schedule, index) => (
                <div key={index} className="flex justify-between text-sm">
                  <span className="text-[#6a6a67]">{schedule.day}</span>
                  <span>{schedule.hours}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#8a8a7f] text-white rounded-lg p-6">
            <h3 className="text-lg mb-3">Soporte de Emergencia</h3>
            <p className="text-sm opacity-90 mb-4">
              Para problemas críticos fuera del horario normal
            </p>
            <div className="text-xl mb-2">+57 234 134 1431</div>
            <p className="text-xs opacity-75">
              Disponible 24/7 para clientes premium
            </p>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div>
        <h2 className="mb-6">Preguntas Frecuentes</h2>
        <div className="space-y-4">
          {faqItems.map((item, index) => (
            <div key={index} className="bg-[#e8e8df] rounded-lg p-6">
              <h3 className="text-lg mb-3">{item.question}</h3>
              <p className="text-sm text-[#6a6a67]">{item.answer}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Additional Help */}
      <div className="bg-[#c8c8bf] rounded-lg p-8 mt-8 text-center">
        <h2 className="mb-4">¿Necesitas ayuda inmediata?</h2>
        <p className="text-[#4a4a47] mb-6">
          Nuestro equipo está listo para atenderte por WhatsApp
        </p>
        <button className="bg-[#25D366] text-white px-8 py-3 rounded hover:bg-[#20BA5A] transition-colors flex items-center gap-2 mx-auto">
          <MessageCircle className="w-5 h-5" />
          Chatear por WhatsApp
        </button>
      </div>
    </div>
  );
}
