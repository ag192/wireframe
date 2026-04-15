import { Package, CheckCircle, Star } from "lucide-react";

export function Productos() {
  const products = [
    {
      name: "Plan Básico",
      price: "Gratis",
      period: "siempre",
      description: "Perfecto para empezar a digitalizar tu producción",
      features: [
        "Registro de hasta 5 cultivos",
        "Acceso a la app móvil",
        "Pronóstico del clima",
        "Soporte por email",
        "Recursos educativos básicos"
      ],
      recommended: false
    },
    {
      name: "Plan Productor",
      price: "$49.000",
      period: "mes",
      description: "Para agricultores que quieren llevar un control completo",
      features: [
        "Cultivos ilimitados",
        "Todas las herramientas de gestión",
        "Análisis y reportes avanzados",
        "Marketplace para vender",
        "Soporte prioritario",
        "Capacitaciones mensuales",
        "Backup automático en la nube"
      ],
      recommended: true
    },
    {
      name: "Plan Empresarial",
      price: "$199.000",
      period: "mes",
      description: "Solución completa para fincas y cooperativas",
      features: [
        "Todo del Plan Productor",
        "Múltiples usuarios",
        "Gestión de equipos",
        "API y integraciones",
        "Asesoría técnica personalizada",
        "Sensores IoT incluidos",
        "Gestor de cuenta dedicado",
        "Reportes personalizados"
      ],
      recommended: false
    }
  ];

  const addons = [
    {
      name: "Sensores Climáticos IoT",
      price: "$350.000",
      description: "Kit de sensores para monitoreo automático de temperatura, humedad y lluvia",
      type: "Una vez"
    },
    {
      name: "Capacitación Presencial",
      price: "$80.000",
      description: "Taller presencial de 4 horas en tu finca o cooperativa",
      type: "Por sesión"
    },
    {
      name: "Consultoría Especializada",
      price: "$120.000",
      description: "Asesoría personalizada con expertos agrónomos",
      type: "Por hora"
    }
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="mb-4">Productos y Servicios</h1>
        <p className="text-[#6a6a67]">
          Elige el plan que mejor se adapte a tus necesidades. Todos incluyen prueba gratuita de 30 días.
        </p>
      </div>

      {/* Pricing Plans */}
      <div className="mb-12">
        <h2 className="mb-6 text-center">Planes de Suscripción</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {products.map((product, index) => (
            <div
              key={index}
              className={`bg-[#e8e8df] rounded-lg p-8 ${
                product.recommended ? "ring-2 ring-[#8a8a7f] relative" : ""
              }`}
            >
              {product.recommended && (
                <div className="absolute top-0 right-6 -translate-y-1/2 bg-[#8a8a7f] text-white px-4 py-1 rounded-full text-xs flex items-center gap-1">
                  <Star className="w-3 h-3 fill-white" />
                  Recomendado
                </div>
              )}
              <div className="text-center mb-6">
                <h3 className="text-xl mb-2">{product.name}</h3>
                <div className="mb-2">
                  <span className="text-3xl">{product.price}</span>
                  {product.period !== "siempre" && (
                    <span className="text-sm text-[#6a6a67]"> / {product.period}</span>
                  )}
                </div>
                <p className="text-sm text-[#6a6a67]">{product.description}</p>
              </div>
              <ul className="space-y-3 mb-8">
                {product.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm">
                    <CheckCircle className="w-5 h-5 text-[#6a6a67] flex-shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <button
                className={`w-full py-3 rounded transition-colors ${
                  product.recommended
                    ? "bg-[#8a8a7f] text-white hover:bg-[#6a6a67]"
                    : "bg-[#4a4a47] text-white hover:bg-[#6a6a67]"
                }`}
              >
                {product.price === "Gratis" ? "Comenzar Gratis" : "Iniciar Prueba Gratis"}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Add-ons */}
      <div className="mb-8">
        <h2 className="mb-6">Servicios Adicionales</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {addons.map((addon, index) => (
            <div key={index} className="bg-[#e8e8df] rounded-lg p-6">
              <div className="flex items-start gap-3 mb-4">
                <div className="bg-[#8a8a7f] text-white p-2 rounded">
                  <Package className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg mb-1">{addon.name}</h3>
                  <div className="text-sm text-[#6a6a67] mb-2">{addon.type}</div>
                </div>
              </div>
              <p className="text-sm text-[#6a6a67] mb-4">{addon.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-xl">{addon.price}</span>
                <button className="text-sm text-[#4a4a47] hover:underline">
                  Más info
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Comparison Table */}
      <div className="bg-[#e8e8df] rounded-lg p-8 mb-8">
        <h2 className="mb-6">Comparación de Planes</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#c8c8bf]">
                <th className="text-left py-3 pr-4">Característica</th>
                <th className="text-center py-3 px-4">Básico</th>
                <th className="text-center py-3 px-4">Productor</th>
                <th className="text-center py-3 px-4">Empresarial</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-[#c8c8bf]">
                <td className="py-3 pr-4">Número de cultivos</td>
                <td className="text-center py-3 px-4">5</td>
                <td className="text-center py-3 px-4">Ilimitado</td>
                <td className="text-center py-3 px-4">Ilimitado</td>
              </tr>
              <tr className="border-b border-[#c8c8bf]">
                <td className="py-3 pr-4">Usuarios</td>
                <td className="text-center py-3 px-4">1</td>
                <td className="text-center py-3 px-4">1</td>
                <td className="text-center py-3 px-4">10+</td>
              </tr>
              <tr className="border-b border-[#c8c8bf]">
                <td className="py-3 pr-4">Marketplace</td>
                <td className="text-center py-3 px-4">-</td>
                <td className="text-center py-3 px-4">✓</td>
                <td className="text-center py-3 px-4">✓</td>
              </tr>
              <tr className="border-b border-[#c8c8bf]">
                <td className="py-3 pr-4">Soporte</td>
                <td className="text-center py-3 px-4">Email</td>
                <td className="text-center py-3 px-4">Prioritario</td>
                <td className="text-center py-3 px-4">Dedicado</td>
              </tr>
              <tr className="border-b border-[#c8c8bf]">
                <td className="py-3 pr-4">Capacitación</td>
                <td className="text-center py-3 px-4">-</td>
                <td className="text-center py-3 px-4">Mensual</td>
                <td className="text-center py-3 px-4">Personalizada</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* FAQ */}
      <div className="bg-[#e8e8df] rounded-lg p-8 mb-8">
        <h2 className="mb-6">Preguntas Frecuentes sobre Planes</h2>
        <div className="space-y-4">
          <div>
            <h3 className="text-lg mb-2">¿Puedo cambiar de plan en cualquier momento?</h3>
            <p className="text-sm text-[#6a6a67]">
              Sí, puedes actualizar o reducir tu plan cuando lo necesites. Los cambios se aplican en el próximo ciclo de facturación.
            </p>
          </div>
          <div>
            <h3 className="text-lg mb-2">¿La prueba gratuita requiere tarjeta de crédito?</h3>
            <p className="text-sm text-[#6a6a67]">
              No, puedes probar cualquier plan durante 30 días sin necesidad de registrar un método de pago.
            </p>
          </div>
          <div>
            <h3 className="text-lg mb-2">¿Hay descuentos por pago anual?</h3>
            <p className="text-sm text-[#6a6a67]">
              Sí, ofrecemos 20% de descuento si pagas anualmente. Contacta a nuestro equipo para más información.
            </p>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-[#8a8a7f] text-white rounded-lg p-8 text-center">
        <h2 className="mb-4">¿No estás seguro cuál plan elegir?</h2>
        <p className="mb-6 opacity-90">
          Nuestro equipo puede ayudarte a seleccionar el plan perfecto para tu operación
        </p>
        <button className="bg-white text-[#4a4a47] px-8 py-3 rounded hover:bg-[#e8e8df] transition-colors">
          Hablar con un Asesor
        </button>
      </div>
    </div>
  );
}
