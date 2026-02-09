import { Link } from "react-router-dom";
import { Heart, MessageCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Boat } from "@shared/api";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  boat: Boat;
  onFavorite?: (boatId: string) => void;
  isFavorited?: boolean;
}

export function ProductCard({
  boat,
  onFavorite,
  isFavorited = false,
}: ProductCardProps) {
  const whatsappLink = `https://wa.me/${boat.seller.whatsapp.replace(/\D/g, "")}?text=Olá! Gostaria de agendar uma visita para conhecer: ${boat.title}`;

  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300 h-full flex flex-col">
      <Link to={`/product/${boat.id}`} className="flex-1 flex flex-col">
        {/* Image Container */}
        <div className="relative overflow-hidden bg-gray-100 aspect-square">
          <img
            src={boat.mainImage}
            alt={boat.title}
            className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
          />

          {/* Favorite Button */}
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onFavorite?.(boat.id);
            }}
            className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow"
          >
            <Heart
              className={cn(
                "w-5 h-5",
                isFavorited ? "fill-red-500 text-red-500" : "text-gray-600",
              )}
            />
          </button>

          {/* Documentation Badge */}
          {boat.isDocumented && (
            <div className="absolute top-3 left-3">
              <Badge className="bg-green-600 hover:bg-green-700">
                Documentação em dia
              </Badge>
            </div>
          )}

          {/* Status Badge */}
          {boat.status !== "disponivel" && (
            <div className="absolute bottom-3 left-3">
              <Badge
                className={cn(
                  boat.status === "negociacao"
                    ? "bg-yellow-600"
                    : "bg-gray-600",
                )}
              >
                {boat.status === "negociacao" ? "Em Negociação" : "Vendido"}
              </Badge>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4 flex-1 flex flex-col">
          {/* Title */}
          <h3 className="font-semibold text-gray-900 line-clamp-2 mb-2">
            {boat.title}
          </h3>

          {/* Specs Preview */}
          <div className="text-xs text-gray-600 space-y-1 mb-4 flex-1">
            <p>
              🎯 {boat.specifications.length}m •{" "}
              {boat.specifications.passengerCapacity} passageiros
            </p>
            <p>
              ⚙️ {boat.specifications.motorType} •{" "}
              {boat.specifications.horsepower} HP
            </p>
          </div>

          {/* Highlights */}
          {boat.highlights.length > 0 && (
            <div className="flex gap-2 flex-wrap mb-4">
              {boat.highlights.slice(0, 2).map((highlight) => (
                <Badge key={highlight.id} variant="outline" className="text-xs">
                  {highlight.label}
                </Badge>
              ))}
            </div>
          )}

          {/* Price */}
          <div className="border-t pt-3">
            <p className="text-2xl font-bold text-blue-900">
              R${" "}
              {boat.price.toLocaleString("pt-BR", {
                minimumFractionDigits: 0,
                maximumFractionDigits: 0,
              })}
            </p>
          </div>
        </div>
      </Link>

      {/* Schedule Visit Button - Outside Link */}
      <div className="px-4 pb-4">
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full"
        >
          <Button className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold flex items-center justify-center gap-2">
            <MessageCircle className="w-4 h-4" />
            Agendar Visita
          </Button>
        </a>
      </div>
    </div>
  );
}
