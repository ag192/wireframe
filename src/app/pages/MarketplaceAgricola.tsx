import { ShoppingCart, TrendingUp, Package, Star } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function MarketplaceAgricola() {
  const products = [
    {
      name: "Tomates Orgánicos",
      producer: "Finca La Esperanza",
      price: "$15.000",
      unit: "kg",
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1708771641703-0df3d179cec3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ3JpY3VsdHVyYWwlMjBtYXJrZXRwbGFjZSUyMHZlZ2V0YWJsZXN8ZW58MXx8fHwxNzc2Mjg4ODY1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      name: "Plátano Premium",
      producer: "Cultivos Del Valle",
      price: "$8.000",
      unit: "kg",
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1708771641703-0df3d179cec3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ3JpY3VsdHVyYWwlMjBtYXJrZXRwbGFjZSUyMHZlZ2V0YWJsZXN8ZW58MXx8fHwxNzc2Mjg4ODY1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      name: "Yuca Fresca",
      producer: "Agro Campo Verde",
      price: "$5.000",
      unit: "kg",
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1708771641703-0df3d179cec3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ3JpY3VsdHVyYWwlMjBtYXJrZXRwbGFjZSUyMHZlZ2V0YWJsZXN8ZW58MXx8fHwxNzc2Mjg4ODY1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      name: "Aguacate Hass",
      producer: "Finca San José",
      price: "$12.000",
      unit: "kg",
      rating: 5.0,
      image: "https://images.unsplash.com/photo-1708771641703-0df3d179cec3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ3JpY3VsdHVyYWwlMjBtYXJrZXRwbGFjZSUyMHZlZ2V0YWJsZXN8ZW58MXx8fHwxNzc2Mjg4ODY1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      name: "Maíz Amarillo",
      producer: "Granos del Campo",
      price: "$6.000",
      unit: "kg",
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1708771641703-0df3d179cec3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ3JpY3VsdHVyYWwlMjBtYXJrZXRwbGFjZSUyMHZlZ2V0YWJsZXN8ZW58MXx8fHwxNzc2Mjg4ODY1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      name: "Cilantro Fresco",
      producer: "Huertas Urbanas",
      price: "$3.000",
      unit: "atado",
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1708771641703-0df3d179cec3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ3JpY3VsdHVyYWwlMjBtYXJrZXRwbGFjZSUyMHZlZ2V0YWJsZXN8ZW58MXx8fHwxNzc2Mjg4ODY1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    }
  ];

  const categories = [
    "Frutas",
    "Verduras",
    "Tubérculos",
    "Granos",
    "Hierbas",
    "Lácteos"
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="mb-4">Marketplace Agrícola</h1>
        <p className="text-[#6a6a67]">
          Conecta directamente con productores locales. Vende tus productos o encuentra lo que necesitas.
        </p>
      </div>

      {/* Hero Banner */}
      <div className="bg-[#8a8a7f] text-white rounded-lg p-8 mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="mb-4">Vende directamente sin intermediarios</h2>
            <p className="mb-6 opacity-90">
              Mejores precios para productores y consumidores
            </p>
            <button className="bg-white text-[#4a4a47] px-6 py-3 rounded hover:bg-[#e8e8df] transition-colors">
              Publicar Producto
            </button>
          </div>
          <ShoppingCart className="w-24 h-24 opacity-20" />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-[#e8e8df] rounded-lg p-6 text-center">
          <Package className="w-10 h-10 mx-auto mb-3 text-[#6a6a67]" />
          <div className="text-2xl mb-1">350+</div>
          <div className="text-sm text-[#6a6a67]">Productos Disponibles</div>
        </div>
        <div className="bg-[#e8e8df] rounded-lg p-6 text-center">
          <TrendingUp className="w-10 h-10 mx-auto mb-3 text-[#6a6a67]" />
          <div className="text-2xl mb-1">150+</div>
          <div className="text-sm text-[#6a6a67]">Productores Activos</div>
        </div>
        <div className="bg-[#e8e8df] rounded-lg p-6 text-center">
          <Star className="w-10 h-10 mx-auto mb-3 text-[#6a6a67]" />
          <div className="text-2xl mb-1">4.8</div>
          <div className="text-sm text-[#6a6a67]">Calificación Promedio</div>
        </div>
      </div>

      {/* Categories */}
      <div className="mb-8">
        <h2 className="mb-4">Categorías</h2>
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

      {/* Products Grid */}
      <div>
        <h2 className="mb-6">Productos Destacados</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, index) => (
            <div key={index} className="bg-[#e8e8df] rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-[#c8c8bf] overflow-hidden">
                <ImageWithFallback
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4">
                <h3 className="text-sm mb-1">{product.name}</h3>
                <p className="text-xs text-[#6a6a67] mb-3">{product.producer}</p>
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <span className="text-lg">{product.price}</span>
                    <span className="text-xs text-[#6a6a67]"> / {product.unit}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-[#8a8a7f] text-[#8a8a7f]" />
                    <span className="text-xs">{product.rating}</span>
                  </div>
                </div>
                <button className="w-full bg-[#4a4a47] text-white py-2 rounded text-sm hover:bg-[#6a6a67] transition-colors">
                  Agregar al carrito
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-[#e8e8df] rounded-lg p-8 mt-8 text-center">
        <h2 className="mb-4">¿Eres productor?</h2>
        <p className="text-[#6a6a67] mb-6">
          Únete a nuestra plataforma y llega a miles de clientes potenciales
        </p>
        <button className="bg-[#4a4a47] text-white px-8 py-3 rounded hover:bg-[#6a6a67] transition-colors">
          Registrarme como Vendedor
        </button>
      </div>
    </div>
  );
}
