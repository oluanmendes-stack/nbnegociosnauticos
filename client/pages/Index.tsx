import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/ProductCard";
import { Boat } from "@shared/api";
import {
  Search,
  Anchor,
  TrendingUp,
  Award,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const HERO_IMAGES = [
  {
    src: "https://cdn.builder.io/api/v1/image/assets%2F60763fb316bb494498e6339540a33d2e%2Fda842563a1444e8fb97946330c975adf?format=webp&width=800",
    alt: "Equipe profissional em negociações",
  },
  {
    src: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop",
    alt: "Pessoas trabalhando em vendas",
  },
  {
    src: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop",
    alt: "Sucesso em negociações",
  },
];

export default function Index() {
  const [boats, setBoats] = useState<Boat[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentHeroIndex, setCurrentHeroIndex] = useState(0);

  // Fetch boats from API
  useEffect(() => {
    const fetchBoats = async () => {
      try {
        const response = await fetch("/api/products");
        if (response.ok) {
          const data = await response.json();
          setBoats(data.boats || []);
        }
      } catch (error) {
        console.error("Error fetching boats:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchBoats();
  }, []);

  const featuredBoats = boats.slice(0, 4);

  // Auto-play carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentHeroIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextHero = () => {
    setCurrentHeroIndex((prev) => (prev + 1) % HERO_IMAGES.length);
  };

  const prevHero = () => {
    setCurrentHeroIndex((prev) =>
      prev === 0 ? HERO_IMAGES.length - 1 : prev - 1,
    );
  };

  return (
    <Layout>
      {/* Promo Banner */}
      <div className="bg-orange-500 text-white py-3 px-4 text-center font-semibold text-sm md:text-base">
        🎉 Na sua primeira compra aproveite{" "}
        <span className="underline">FRETE GRÁTIS</span>
      </div>

      {/* Hero Carousel Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Left Content */}
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Encontre a sua Embarcação Perfeita
              </h1>
              <p className="text-blue-100 text-lg mb-6">
                Explore o maior catálogo de embarcações, motores e peças da
                região Norte. Confiança e segurança em cada compra.
              </p>
              <div className="flex gap-3 flex-col sm:flex-row">
                <Link to="/listings">
                  <Button className="bg-orange-500 hover:bg-orange-600 text-white font-semibold w-full sm:w-auto">
                    <Search className="w-5 h-5 mr-2" />
                    Explorar Anúncios
                  </Button>
                </Link>
              </div>
            </div>

            {/* Right Carousel */}
            <div className="relative h-80 md:h-96 rounded-lg overflow-hidden shadow-lg group">
              {/* Carousel Images */}
              {HERO_IMAGES.map((image, idx) => (
                <img
                  key={idx}
                  src={image.src}
                  alt={image.alt}
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                    idx === currentHeroIndex ? "opacity-100" : "opacity-0"
                  }`}
                />
              ))}

              {/* Navigation Arrows */}
              <button
                onClick={prevHero}
                className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-md transition-all opacity-0 group-hover:opacity-100 z-10"
              >
                <ChevronLeft className="w-5 h-5 text-gray-900" />
              </button>
              <button
                onClick={nextHero}
                className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-md transition-all opacity-0 group-hover:opacity-100 z-10"
              >
                <ChevronRight className="w-5 h-5 text-gray-900" />
              </button>

              {/* Pagination Dots */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                {HERO_IMAGES.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentHeroIndex(idx)}
                    className={`w-2.5 h-2.5 rounded-full transition-all ${
                      idx === currentHeroIndex
                        ? "bg-white w-6"
                        : "bg-white/60 hover:bg-white/80"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
          <div className="text-center">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Anchor className="w-8 h-8 text-blue-900" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">
              Embarcações Certificadas
            </h3>
            <p className="text-gray-600 text-sm">
              Todas com documentação em dia e verificadas
            </p>
          </div>
          <div className="text-center">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="w-8 h-8 text-green-900" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Especialistas</h3>
            <p className="text-gray-600 text-sm">
              Nadyene e Zé Henrique com anos de experiência
            </p>
          </div>
          <div className="text-center">
            <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="w-8 h-8 text-orange-900" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Melhores Preços</h3>
            <p className="text-gray-600 text-sm">
              Compare e encontre as melhores ofertas
            </p>
          </div>
          <div className="text-center">
            <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-purple-900" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Fácil Busca</h3>
            <p className="text-gray-600 text-sm">
              Filtros avançados para encontrar exatamente o que precisa
            </p>
          </div>
        </div>
      </section>

      {/* Flash Sale / Destaques em Oferta Section */}
      <section className="bg-gradient-to-r from-orange-500 to-orange-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2">
                🔥 Destaques em Oferta
              </h2>
              <p className="text-orange-100 text-lg">
                Ofertas especiais e negócios incríveis para você!
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {featuredBoats.slice(0, 4).map((boat) => (
              <Link key={boat.id} to={`/product/${boat.id}`}>
                <div className="bg-white rounded-lg overflow-hidden hover:shadow-xl transition-shadow">
                  <div className="relative aspect-square overflow-hidden bg-gray-200">
                    <img
                      src={boat.mainImage}
                      alt={boat.title}
                      className="w-full h-full object-cover hover:scale-110 transition-transform"
                    />
                    <div className="absolute top-2 right-2 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                      Oferta
                    </div>
                  </div>
                  <div className="p-3">
                    <h3 className="font-semibold text-gray-900 line-clamp-2 text-sm mb-2">
                      {boat.title}
                    </h3>
                    <p className="text-xl font-bold text-orange-600">
                      R${" "}
                      {boat.price.toLocaleString("pt-BR", {
                        minimumFractionDigits: 0,
                      })}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Embarcações em Destaque
              </h2>
              <p className="text-gray-600">
                Veja as adições mais recentes ao nosso catálogo
              </p>
            </div>
            <Link to="/listings">
              <Button variant="outline" className="hidden sm:inline-flex">
                Ver Todos
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {featuredBoats.map((boat) => (
              <ProductCard key={boat.id} boat={boat} />
            ))}
          </div>

          <Link to="/listings" className="sm:hidden">
            <Button variant="outline" className="w-full">
              Ver Todos os Anúncios
            </Button>
          </Link>
        </div>
      </section>

      {/* Categories Section */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">
          Navegue por Categoria
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              name: "Todos",
              category: "",
              icon: "📋",
              description: "Ver todos os anúncios",
            },
            {
              name: "Barcos",
              category: "barcos",
              icon: "⛵",
              description: "Barcos diversos",
            },
            {
              name: "Lanchas",
              category: "lanchas",
              icon: "⚡",
              description: "Lanchas rápidas e ágeis",
            },
            {
              name: "Ferrybolte",
              category: "ferrybolte",
              icon: "🚢",
              description: "Ferryboltes especializadas",
            },
            {
              name: "Balsas",
              category: "balsas",
              icon: "🛶",
              description: "Balsas de transporte",
            },
            {
              name: "Expressos",
              category: "expressos",
              icon: "🚀",
              description: "Embarcações expressas",
            },
            {
              name: "Rebocador",
              category: "rebocador",
              icon: "🔗",
              description: "Rebocadores fluviais",
            },
            {
              name: "Petroleiro",
              category: "petroleiro",
              icon: "🛢️",
              description: "Petroleiros",
            },
            {
              name: "Bajara",
              category: "bajara",
              icon: "⛲",
              description: "Bajaras",
            },
            {
              name: "Motores",
              category: "motores",
              icon: "⚙️",
              description: "Motores náuticos",
            },
            {
              name: "Reversor",
              category: "reversor",
              icon: "🔄",
              description: "Reversores",
            },
            {
              name: "Máquinas Pesadas",
              category: "maquinas-pesadas",
              icon: "🏗️",
              description: "Máquinas pesadas",
            },
            {
              name: "Caminhões",
              category: "caminhoes",
              icon: "🚚",
              description: "Caminhões",
            },
            {
              name: "Peças Marítimo",
              category: "pecas-maritimo",
              icon: "⚓",
              description: "Peças marítimas",
            },
            {
              name: "Peças Maquinário",
              category: "pecas-maquinario",
              icon: "🔧",
              description: "Peças de maquinário",
            },
          ].map((cat) => (
            <Link
              key={cat.category || "todos"}
              to={
                cat.category
                  ? `/listings?category=${cat.category}`
                  : "/listings"
              }
              className="group"
            >
              <div className="bg-white rounded-lg border border-gray-200 p-6 md:p-8 text-center hover:shadow-lg hover:border-blue-900 transition-all duration-300 h-full flex flex-col items-center justify-center">
                <p className="text-5xl md:text-6xl mb-6">{cat.icon}</p>
                <h3 className="text-lg md:text-xl font-bold text-gray-900 group-hover:text-blue-900 mb-3 line-clamp-2">
                  {cat.name}
                </h3>
                <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                  {cat.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>


      {/* Contact Section */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="bg-white rounded-lg border border-gray-200 p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Precisa de Ajuda?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-bold text-gray-900 mb-2">Contato Direto</h3>
              <p className="text-gray-600 mb-4">
                Fale diretamente com nossos especialistas:
              </p>
              <div className="space-y-3">
                <div>
                  <p className="font-semibold text-gray-900">Nadyene Barros</p>
                  <a
                    href="tel:5592992847822"
                    className="text-blue-600 hover:text-blue-900"
                  >
                    (92) 99284-7822
                  </a>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Zé Henrique</p>
                  <a
                    href="tel:5592992847822"
                    className="text-blue-600 hover:text-blue-900"
                  >
                    (92) 99284-7822
                  </a>
                </div>
              </div>
            </div>
            <div>
              <h3 className="font-bold text-gray-900 mb-2">WhatsApp</h3>
              <p className="text-gray-600 mb-4">
                Envie mensagens rápidas via WhatsApp:
              </p>
              <a
                href="https://wa.me/5592992847822"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white hover:bg-gray-100 px-6 py-2 rounded-lg font-semibold transition-colors"
              >
                <img
                  src="https://cdn.builder.io/api/v1/image/assets%2F60763fb316bb494498e6339540a33d2e%2F678acbbe7e3046849b761b41d71adea8?format=webp&width=800&height=1200"
                  alt="WhatsApp"
                  className="w-5 h-5"
                />
                Abrir WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
