import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, Heart, User, Menu, X, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { useAuth } from "@/lib/auth-context";
import { useFavorites } from "@/lib/use-favorites";

const CATEGORIES = [
  { label: "Todos", path: "/listings" },
  { label: "Barcos", path: "/listings?category=barcos" },
  { label: "Lanchas", path: "/listings?category=lanchas" },
  { label: "Ferrybolte", path: "/listings?category=ferrybolte" },
  { label: "Balsas", path: "/listings?category=balsas" },
  { label: "Expressos", path: "/listings?category=expressos" },
  { label: "Rebocador", path: "/listings?category=rebocador" },
  { label: "Petroleiro", path: "/listings?category=petroleiro" },
  { label: "Bajara", path: "/listings?category=bajara" },
  { label: "Motores", path: "/listings?category=motores" },
  { label: "Reversor", path: "/listings?category=reversor" },
  { label: "Máquinas Pesadas", path: "/listings?category=maquinas-pesadas" },
  { label: "Caminhões", path: "/listings?category=caminhoes" },
  { label: "Peças Marítimo", path: "/listings?category=pecas-maritimo" },
  { label: "Peças Maquinário", path: "/listings?category=pecas-maquinario" },
];

export function Header() {
  const navigate = useNavigate();
  const { user, logout, isAuthenticated } = useAuth();
  const { getFavoriteCount } = useFavorites();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Navigate to listings with search query
      window.location.href = `/listings?search=${encodeURIComponent(searchQuery)}`;
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center gap-2">
            <img
              src="https://cdn.builder.io/api/v1/image/assets%2F60763fb316bb494498e6339540a33d2e%2F0fb1f43b9a0b4284b730baf5ed97f803?format=webp&width=800"
              alt="NB Negocios Nauticos"
              className="h-16 w-auto"
            />
          </Link>

          {/* Search Bar - Center */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 mx-8">
            <div className="w-full max-w-2xl relative">
              <Input
                type="text"
                placeholder="Buscar embarcações, motores, peças..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-4 pr-12 py-2.5 border-gray-300 rounded-lg focus:border-blue-900 focus:ring-blue-900"
              />
              <button
                type="submit"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blue-900"
              >
                <Search className="w-5 h-5" />
              </button>
            </div>
          </form>

          {/* Right Actions */}
          <div className="flex items-center gap-2 md:gap-4">
            {/* Favorites Link */}
            <Link
              to="/favorites"
              className="hidden sm:flex items-center gap-2 text-gray-700 hover:text-red-600 transition-colors relative"
            >
              <Heart className="w-5 h-5" />
              <span className="text-sm hidden md:inline">Favoritos</span>
              {getFavoriteCount() > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {getFavoriteCount()}
                </span>
              )}
            </Link>

            {/* User Menu or Auth Buttons */}
            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="hidden sm:flex items-center gap-2 text-gray-700 hover:text-blue-900 transition-colors"
                >
                  <User className="w-5 h-5" />
                  <span className="text-sm hidden md:inline truncate max-w-[100px]">
                    {user?.name}
                  </span>
                </button>

                {/* User Menu Dropdown */}
                {isUserMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                    <Link
                      to="/favorites"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => setIsUserMenuOpen(false)}
                    >
                      ❤️ Meus Favoritos
                    </Link>
                    <a
                      href="#"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      👤 Minha Conta
                    </a>
                    <Link
                      to="/orders"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => setIsUserMenuOpen(false)}
                    >
                      📋 Meus Pedidos
                    </Link>
                    {user?.isAdmin && (
                      <>
                        <div className="border-t border-gray-200 my-1" />
                        <Link
                          to="/admin"
                          className="block px-4 py-2 text-sm text-blue-600 hover:bg-blue-50 font-semibold"
                          onClick={() => setIsUserMenuOpen(false)}
                        >
                          ⚙️ Painel Admin
                        </Link>
                      </>
                    )}
                    <button
                      onClick={() => {
                        logout();
                        setIsUserMenuOpen(false);
                        navigate("/");
                      }}
                      className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                    >
                      <LogOut className="w-4 h-4" />
                      Sair
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="hidden sm:flex gap-2">
                <Link to="/login">
                  <Button variant="outline" className="h-9">
                    Entrar
                  </Button>
                </Link>
                <Link to="/register">
                  <Button className="bg-blue-900 hover:bg-blue-800 text-white h-9">
                    Cadastrar
                  </Button>
                </Link>
              </div>
            )}


            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-gray-700 hover:text-blue-900"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <form onSubmit={handleSearch} className="md:hidden pb-4">
          <div className="relative">
            <Input
              type="text"
              placeholder="Buscar embarcações..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-4 pr-12 py-2 border-gray-300 rounded-lg"
            />
            <button
              type="submit"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
            >
              <Search className="w-5 h-5" />
            </button>
          </div>
        </form>

        {/* Categories Navigation */}
        <div
          className={cn(
            "border-t border-gray-200 transition-all duration-300",
            isMobileMenuOpen ? "block" : "hidden md:block",
          )}
        >
          <div className="flex flex-col md:flex-row md:items-center md:overflow-x-auto gap-1 py-3 md:py-2">
            {CATEGORIES.map((category) => (
              <Link
                key={category.path}
                to={category.path}
                className="px-3 md:px-3 py-2 md:py-3 text-xs md:text-sm font-medium text-gray-700 hover:text-blue-900 hover:bg-gray-50 md:hover:bg-transparent md:border-b-2 md:border-transparent md:hover:border-blue-900 transition-colors whitespace-nowrap flex-shrink-0"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {category.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Mobile Menu Actions */}
        {isMobileMenuOpen && (
          <div className="border-t border-gray-200 py-4 space-y-3 md:hidden">
            <Link
              to="/favorites"
              className="w-full flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-50"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <Heart className="w-5 h-5" />
              <span>
                Favoritos {getFavoriteCount() > 0 && `(${getFavoriteCount()})`}
              </span>
            </Link>

            {isAuthenticated ? (
              <>
                <a
                  href="#"
                  className="w-full flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-50"
                >
                  <User className="w-5 h-5" />
                  <span>Minha Conta</span>
                </a>
                <Link
                  to="/orders"
                  className="w-full flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-50"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <span>📋</span>
                  <span>Meus Pedidos</span>
                </Link>
                {user?.isAdmin && (
                  <Link
                    to="/admin"
                    className="w-full flex items-center gap-2 px-4 py-2 text-blue-600 hover:bg-blue-50 font-semibold border-t border-gray-200 mt-2 pt-2"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <span>⚙️</span>
                    <span>Painel Admin</span>
                  </Link>
                )}
                <button
                  onClick={() => {
                    logout();
                    setIsMobileMenuOpen(false);
                    navigate("/");
                  }}
                  className="w-full text-left flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50"
                >
                  <LogOut className="w-5 h-5" />
                  <span>Sair</span>
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="w-full"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <Button variant="outline" className="w-full">
                    Entrar
                  </Button>
                </Link>
                <Link
                  to="/register"
                  className="w-full"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <Button className="w-full bg-blue-900 hover:bg-blue-800 text-white">
                    Cadastrar
                  </Button>
                </Link>
              </>
            )}

          </div>
        )}
      </div>
    </header>
  );
}
