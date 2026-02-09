import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { Filters } from "@/components/Filters";
import { ProductCard } from "@/components/ProductCard";
import { ListingFilters, Boat } from "@shared/api";
import { Button } from "@/components/ui/button";

export default function Listings() {
  const [searchParams] = useSearchParams();
  const [boats, setBoats] = useState<Boat[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<ListingFilters>({});
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [sortBy, setSortBy] = useState<
    "relevancia" | "preco-asc" | "preco-desc" | "recentes"
  >("relevancia");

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

  // Get category from URL params
  const category = searchParams.get("category") as Boat["category"] | null;
  const searchQuery = searchParams.get("search") || "";

  // Filter boats based on category, search, and filters
  const filteredBoats = useMemo(() => {
    let boatsToFilter = boats.filter((boat) => {
      // Filter by category if provided
      if (category && boat.category !== category) return false;

      // Filter by search query
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        if (
          !boat.title.toLowerCase().includes(query) &&
          !boat.description.toLowerCase().includes(query)
        ) {
          return false;
        }
      }

      // Apply price filter
      if (filters.priceRange) {
        if (
          boat.price < filters.priceRange.min ||
          boat.price > filters.priceRange.max
        ) {
          return false;
        }
      }

      // Apply motor type filter
      if (filters.motorTypes && filters.motorTypes.length > 0) {
        if (!filters.motorTypes.includes(boat.specifications.motorType)) {
          return false;
        }
      }

      // Apply horsepower filter
      if (filters.horsepower) {
        const hp = boat.specifications.horsepower;
        if (hp < filters.horsepower.min || hp > filters.horsepower.max) {
          return false;
        }
      }

      // Apply passenger capacity filter
      if (filters.passengerCapacity) {
        const capacity = boat.specifications.passengerCapacity;
        if (
          capacity < filters.passengerCapacity.min ||
          capacity > filters.passengerCapacity.max
        ) {
          return false;
        }
      }

      // Apply length filter
      if (filters.length) {
        const length = boat.specifications.length;
        if (length < filters.length.min || length > filters.length.max) {
          return false;
        }
      }

      // Apply hull material filter
      if (filters.hullMaterials && filters.hullMaterials.length > 0) {
        if (!filters.hullMaterials.includes(boat.specifications.hullMaterial)) {
          return false;
        }
      }

      // Apply location filter
      if (filters.location) {
        if (!boat.specifications.location.includes(filters.location)) {
          return false;
        }
      }

      return true;
    });

    // Apply sorting
    switch (sortBy) {
      case "preco-asc":
        boatsToFilter.sort((a, b) => a.price - b.price);
        break;
      case "preco-desc":
        boatsToFilter.sort((a, b) => b.price - a.price);
        break;
      case "recentes":
        boatsToFilter.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
        );
        break;
      case "relevancia":
      default:
        // Keep original order
        break;
    }

    return boatsToFilter;
  }, [boats, category, searchQuery, filters, sortBy]);

  const handleFavorite = (boatId: string) => {
    setFavorites((prev) => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(boatId)) {
        newFavorites.delete(boatId);
      } else {
        newFavorites.add(boatId);
      }
      return newFavorites;
    });
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Page Title */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {searchQuery
              ? `Resultados para: "${searchQuery}"`
              : category
                ? `${category.charAt(0).toUpperCase() + category.slice(1).replace("-", " ")}`
                : "Todos os Anúncios"}
          </h1>
          <p className="text-gray-600">
            {filteredBoats.length} resultado
            {filteredBoats.length !== 1 ? "s" : ""} encontrado
            {filteredBoats.length !== 1 ? "s" : ""}
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar - Filters */}
          <aside className="lg:col-span-1">
            <Filters filters={filters} onFiltersChange={setFilters} />
          </aside>

          {/* Main - Products */}
          <div className="lg:col-span-3">
            {/* Sort Options */}
            <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <p className="text-sm text-gray-600">Ordenar por:</p>
                <div className="flex gap-2 flex-wrap">
                  {[
                    { value: "relevancia" as const, label: "Relevância" },
                    { value: "recentes" as const, label: "Mais recentes" },
                    { value: "preco-asc" as const, label: "Menor preço" },
                    { value: "preco-desc" as const, label: "Maior preço" },
                  ].map((option) => (
                    <Button
                      key={option.value}
                      variant={sortBy === option.value ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSortBy(option.value)}
                      className={
                        sortBy === option.value ? "bg-blue-900 text-white" : ""
                      }
                    >
                      {option.label}
                    </Button>
                  ))}
                </div>
              </div>
            </div>

            {/* Products Grid */}
            {filteredBoats.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-2 gap-4">
                {filteredBoats.map((boat) => (
                  <ProductCard
                    key={boat.id}
                    boat={boat}
                    onFavorite={handleFavorite}
                    isFavorited={favorites.has(boat.id)}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
                <p className="text-gray-600 mb-4">
                  Nenhum resultado encontrado com os filtros selecionados.
                </p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setFilters({});
                    setSortBy("relevancia");
                  }}
                >
                  Limpar filtros
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
