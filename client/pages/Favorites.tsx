import { Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { mockBoats } from "@/lib/mock-data";
import { useFavorites } from "@/lib/use-favorites";
import { Heart } from "lucide-react";

export default function Favorites() {
  const { favorites, toggleFavorite, getFavoriteBoats } = useFavorites();
  const favoriteBoats = getFavoriteBoats(mockBoats);

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Heart className="w-8 h-8 text-red-500 fill-red-500" />
            <h1 className="text-3xl font-bold text-gray-900">Meus Favoritos</h1>
          </div>
          <p className="text-gray-600">
            {favoriteBoats.length} embarcação
            {favoriteBoats.length !== 1 ? "s" : ""} adicionada
            {favoriteBoats.length !== 1 ? "s" : ""} à lista de favoritos
          </p>
        </div>

        {/* Content */}
        {favoriteBoats.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {favoriteBoats.map((boat) => (
              <ProductCard
                key={boat.id}
                boat={boat}
                onFavorite={toggleFavorite}
                isFavorited={favorites.has(boat.id)}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
            <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Nenhum favorito ainda
            </h2>
            <p className="text-gray-600 mb-6 max-w-md mx-auto">
              Você ainda não adicionou nenhuma embarcação aos favoritos. Explore
              nossos anúncios e adicione as que mais gostar!
            </p>
            <Link to="/listings">
              <Button className="bg-blue-900 hover:bg-blue-800">
                Explorar Anúncios
              </Button>
            </Link>
          </div>
        )}
      </div>
    </Layout>
  );
}
