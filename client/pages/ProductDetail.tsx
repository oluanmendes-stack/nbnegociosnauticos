import { useState, useMemo, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Boat } from "@shared/api";
import { useAuth } from "@/lib/auth-context";
import { useFavorites } from "@/lib/use-favorites";
import {
  Heart,
  MessageCircle,
  Share2,
  ShoppingCart,
  Play,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

const WHATSAPP_NUMBER = "5592992847822";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [boat, setBoat] = useState<Boat | null>(null);
  const [loading, setLoading] = useState(true);

  // Fetch boat from API
  useEffect(() => {
    const fetchBoat = async () => {
      try {
        const response = await fetch("/api/products");
        if (response.ok) {
          const data = await response.json();
          const boats = data.boats || [];
          const foundBoat = boats.find((b: Boat) => b.id === id);
          setBoat(foundBoat || null);
        }
      } catch (error) {
        console.error("Error fetching boat:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchBoat();
  }, [id]);
  const { isFavorited, toggleFavorite } = useFavorites();
  const [newQuestion, setNewQuestion] = useState("");
  const [askerName, setAskerName] = useState("");

  // Combine all media (images + videos) into one carousel
  const allMedia = useMemo(() => {
    const media: { type: "image" | "video"; src: string; index: number }[] = [];
    if (boat) {
      boat.galleryImages.forEach((img, idx) => {
        media.push({ type: "image", src: img, index: idx });
      });
      boat.galleryVideos?.forEach((vid, idx) => {
        media.push({
          type: "video",
          src: vid,
          index: boat.galleryImages.length + idx,
        });
      });
    }
    return media;
  }, [boat]);

  const [currentMediaIndex, setCurrentMediaIndex] = useState(0);

  const nextMedia = () => {
    setCurrentMediaIndex((prev) => (prev + 1) % allMedia.length);
  };

  const prevMedia = () => {
    setCurrentMediaIndex((prev) =>
      prev === 0 ? allMedia.length - 1 : prev - 1,
    );
  };

  if (loading) {
    return (
      <Layout>
        <div className="max-w-7xl mx-auto px-4 py-12 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando...</p>
        </div>
      </Layout>
    );
  }

  if (!boat) {
    return (
      <Layout>
        <div className="max-w-7xl mx-auto px-4 py-12 text-center">
          <h1 className="text-2xl font-bold text-gray-900">
            Embarcação não encontrada
          </h1>
        </div>
      </Layout>
    );
  }

  const handleWhatsapp = () => {
    const message = `Olá! Gostaria de mais informações sobre: ${boat.title}`;
    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, "_blank");
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: boat.title,
        text: `Confira esta embarcação: ${boat.title} - R$ ${boat.price.toLocaleString("pt-BR")}`,
        url: window.location.href,
      });
    }
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="text-sm text-gray-600 mb-6">
          <a href="/" className="hover:text-blue-900">
            Home
          </a>{" "}
          /
          <a
            href={`/listings?category=${boat.category}`}
            className="ml-2 hover:text-blue-900"
          >
            {boat.category}
          </a>{" "}
          /<span className="ml-2 text-gray-900 font-medium">{boat.title}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left - Gallery */}
          <div className="lg:col-span-2">
            {/* Image Carousel */}
            {allMedia.length > 0 ? (
              <div className="mb-8">
                {/* Main Media Display */}
                <div className="bg-gray-100 rounded-lg overflow-hidden mb-4 aspect-square flex items-center justify-center relative group">
                  {allMedia[currentMediaIndex].type === "video" ? (
                    <video
                      src={allMedia[currentMediaIndex].src}
                      controls
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <img
                      src={allMedia[currentMediaIndex].src}
                      alt={`Foto ${currentMediaIndex + 1}`}
                      className="w-full h-full object-cover"
                    />
                  )}

                  {/* Navigation Arrows */}
                  {allMedia.length > 1 && (
                    <>
                      <button
                        onClick={prevMedia}
                        className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-md transition-all opacity-0 group-hover:opacity-100"
                      >
                        <ChevronLeft className="w-6 h-6 text-gray-900" />
                      </button>
                      <button
                        onClick={nextMedia}
                        className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-md transition-all opacity-0 group-hover:opacity-100"
                      >
                        <ChevronRight className="w-6 h-6 text-gray-900" />
                      </button>

                      {/* Pagination Dots */}
                      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                        {allMedia.map((_, idx) => (
                          <button
                            key={idx}
                            onClick={() => setCurrentMediaIndex(idx)}
                            className={cn(
                              "w-2.5 h-2.5 rounded-full transition-all",
                              currentMediaIndex === idx
                                ? "bg-blue-900 w-6"
                                : "bg-white/60 hover:bg-white/80",
                            )}
                          />
                        ))}
                      </div>
                    </>
                  )}

                  {/* Media Counter */}
                  <div className="absolute top-3 left-3 bg-black/60 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {currentMediaIndex + 1} / {allMedia.length}
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-gray-100 rounded-lg overflow-hidden mb-4 aspect-square flex items-center justify-center">
                <img
                  src={boat.mainImage}
                  alt={boat.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            {/* Title and Description */}
            <div className="mb-8">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">
                    {boat.title}
                  </h1>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => boat && toggleFavorite(boat.id)}
                    className="p-3 rounded-lg border border-gray-300 hover:border-gray-400 transition-colors"
                  >
                    <Heart
                      className={cn(
                        "w-6 h-6",
                        boat && isFavorited(boat.id)
                          ? "fill-red-500 text-red-500"
                          : "text-gray-600",
                      )}
                    />
                  </button>
                  <button
                    onClick={handleShare}
                    className="p-3 rounded-lg border border-gray-300 hover:border-gray-400 transition-colors"
                  >
                    <Share2 className="w-6 h-6 text-gray-600" />
                  </button>
                </div>
              </div>

              <p className="text-gray-700 text-lg">{boat.description}</p>
            </div>

            {/* Highlights */}
            {boat.highlights.length > 0 && (
              <div className="mb-8">
                <h3 className="font-bold text-gray-900 mb-3">Destaques:</h3>
                <div className="flex flex-wrap gap-2">
                  {boat.highlights.map((highlight) => (
                    <Badge
                      key={highlight.id}
                      className="bg-blue-100 text-blue-900"
                    >
                      ✓ {highlight.label}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Specifications */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Especificações Técnicas
              </h2>
              <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                <table className="w-full">
                  <tbody>
                    <tr className="border-b border-gray-200">
                      <td className="px-4 py-3 font-semibold text-gray-900 bg-gray-50 w-1/2">
                        Motorização
                      </td>
                      <td className="px-4 py-3 text-gray-700">
                        {boat.specifications.motorType}
                      </td>
                    </tr>
                    <tr className="border-b border-gray-200">
                      <td className="px-4 py-3 font-semibold text-gray-900 bg-gray-50">
                        Potência
                      </td>
                      <td className="px-4 py-3 text-gray-700">
                        {boat.specifications.horsepower} HP
                      </td>
                    </tr>
                    <tr className="border-b border-gray-200">
                      <td className="px-4 py-3 font-semibold text-gray-900 bg-gray-50">
                        Reversor
                      </td>
                      <td className="px-4 py-3 text-gray-700">
                        {boat.specifications.reversor}
                      </td>
                    </tr>
                    <tr className="border-b border-gray-200">
                      <td className="px-4 py-3 font-semibold text-gray-900 bg-gray-50">
                        Comprimento
                      </td>
                      <td className="px-4 py-3 text-gray-700">
                        {boat.specifications.length}m
                      </td>
                    </tr>
                    <tr className="border-b border-gray-200">
                      <td className="px-4 py-3 font-semibold text-gray-900 bg-gray-50">
                        Boca (Largura)
                      </td>
                      <td className="px-4 py-3 text-gray-700">
                        {boat.specifications.width}m
                      </td>
                    </tr>
                    <tr className="border-b border-gray-200">
                      <td className="px-4 py-3 font-semibold text-gray-900 bg-gray-50">
                        Calado
                      </td>
                      <td className="px-4 py-3 text-gray-700">
                        {boat.specifications.draft}m
                      </td>
                    </tr>
                    <tr className="border-b border-gray-200">
                      <td className="px-4 py-3 font-semibold text-gray-900 bg-gray-50">
                        Capacidade (Passageiros)
                      </td>
                      <td className="px-4 py-3 text-gray-700">
                        {boat.specifications.passengerCapacity}
                      </td>
                    </tr>
                    <tr className="border-b border-gray-200">
                      <td className="px-4 py-3 font-semibold text-gray-900 bg-gray-50">
                        Tripulação
                      </td>
                      <td className="px-4 py-3 text-gray-700">
                        {boat.specifications.crewCapacity}
                      </td>
                    </tr>
                    <tr className="border-b border-gray-200">
                      <td className="px-4 py-3 font-semibold text-gray-900 bg-gray-50">
                        Material do Casco
                      </td>
                      <td className="px-4 py-3 text-gray-700">
                        {boat.specifications.hullMaterial}
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-semibold text-gray-900 bg-gray-50">
                        Ano
                      </td>
                      <td className="px-4 py-3 text-gray-700">
                        {boat.specifications.year}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Questions & Answers */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Perguntas
              </h2>

              {/* Ask Question Form */}
              <div className="bg-gray-50 rounded-lg p-6 mb-6 border border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-4">
                  Faça uma pergunta
                </h3>
                <div className="space-y-4">
                  <Input
                    placeholder="Seu nome"
                    value={askerName}
                    onChange={(e) => setAskerName(e.target.value)}
                  />
                  <Textarea
                    placeholder="Sua pergunta..."
                    value={newQuestion}
                    onChange={(e) => setNewQuestion(e.target.value)}
                    rows={3}
                  />
                  <Button className="bg-blue-900 hover:bg-blue-800 text-white">
                    Enviar pergunta
                  </Button>
                </div>
              </div>

              {/* Existing Questions */}
              <div className="space-y-4">
                {boat.questions.length > 0 ? (
                  boat.questions.map((q) => (
                    <div
                      key={q.id}
                      className="bg-white rounded-lg border border-gray-200 p-4"
                    >
                      <div className="mb-3">
                        <p className="font-semibold text-gray-900">
                          {q.userName}
                        </p>
                        <p className="text-gray-700 mt-1">{q.question}</p>
                        <p className="text-sm text-gray-500 mt-2">
                          {new Date(q.createdAt).toLocaleDateString("pt-BR")}
                        </p>
                      </div>
                      {q.answer && (
                        <div className="bg-blue-50 rounded p-3 border-l-4 border-blue-900">
                          <p className="text-sm font-semibold text-blue-900 mb-1">
                            Resposta de {q.answeredBy}
                          </p>
                          <p className="text-gray-700">{q.answer}</p>
                        </div>
                      )}
                    </div>
                  ))
                ) : (
                  <p className="text-gray-600 text-center py-4">
                    Nenhuma pergunta ainda. Seja o primeiro a perguntar!
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Right - Contact Box */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg border border-gray-200 p-6 sticky top-24 h-fit">
              {/* Price */}
              <div className="mb-6">
                <p className="text-gray-600 text-sm mb-1">Preço</p>
                <p className="text-4xl font-bold text-blue-900">
                  R${" "}
                  {boat.price.toLocaleString("pt-BR", {
                    minimumFractionDigits: 0,
                  })}
                </p>
              </div>

              {/* Documentation Status */}
              {boat.isDocumented && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-6">
                  <p className="text-sm text-green-900 font-semibold">
                    ✓ Documentação em dia
                  </p>
                </div>
              )}

              {/* Seller Info */}
              <div className="bg-gray-50 rounded-lg p-4 mb-6 border border-gray-200">
                <p className="text-sm text-gray-600 mb-1">Vendedor</p>
                <p className="font-semibold text-gray-900">
                  {boat.seller.name}
                </p>
                <p className="text-sm text-gray-600 mt-2">
                  {boat.specifications.location}
                </p>
              </div>

              {/* Status Badge */}
              <div className="mb-6">
                <Badge
                  className={cn(
                    boat.status === "disponivel"
                      ? "bg-green-600 hover:bg-green-700"
                      : boat.status === "negociacao"
                        ? "bg-yellow-600 hover:bg-yellow-700"
                        : "bg-gray-600 hover:bg-gray-700",
                  )}
                >
                  {boat.status === "disponivel"
                    ? "Disponível"
                    : boat.status === "negociacao"
                      ? "Em Negociação"
                      : "Vendido"}
                </Badge>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <Button
                  onClick={() => {
                    if (isAuthenticated) {
                      navigate(`/checkout/${boat.id}`);
                    } else {
                      navigate("/login");
                    }
                  }}
                  className="w-full bg-blue-900 hover:bg-blue-800 text-white font-semibold rounded-lg h-12"
                >
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Comprar Agora
                </Button>

                <Button
                  onClick={handleWhatsapp}
                  className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg h-12"
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  WhatsApp
                </Button>
              </div>

              {/* Seller Contact */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <p className="text-sm text-gray-600 mb-3">Contato Direto:</p>
                <a
                  href={`tel:${boat.seller.phone}`}
                  className="text-blue-900 hover:text-blue-700 font-semibold block mb-2"
                >
                  {boat.seller.phone}
                </a>
                <a
                  href={`https://wa.me/${boat.seller.whatsapp.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-600 hover:text-green-700 font-semibold block"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
