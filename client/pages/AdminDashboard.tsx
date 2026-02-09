import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/lib/auth-context";
import { Boat, BoatHighlight } from "@shared/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { AlertCircle, Trash2, Edit2, Plus, ArrowLeft } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

const BOAT_CATEGORIES = [
  "barcos",
  "lanchas",
  "ferrybolte",
  "balsas",
  "expressos",
  "rebocador",
  "petroleiro",
  "bajara",
  "motores",
  "reversor",
  "maquinas-pesadas",
  "caminhoes",
  "pecas-maritimo",
  "pecas-maquinario",
];

const HULL_MATERIALS = ["Alumínio", "Madeira", "Fibra", "Aço"];

interface FormData {
  title: string;
  price: number | string;
  description: string;
  category: string;
  mainImage: string;
  galleryImages: string[];
  galleryVideos?: string[];
  specifications: {
    motorType: string;
    horsepower: number | string;
    reversor: string;
    length: number | string;
    width: number | string;
    draft: number | string;
    passengerCapacity: number | string;
    crewCapacity: number | string;
    hullMaterial: string;
    year: number | string;
    location: string;
    dddPhone?: string;
  };
  highlights: BoatHighlight[];
  isDocumented: boolean;
  seller: {
    name: string;
    phone: string;
    whatsapp: string;
  };
  notes?: string;
}

export default function AdminDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [boats, setBoats] = useState<Boat[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const defaultFormData: FormData = {
    title: "",
    price: "",
    description: "",
    category: "",
    mainImage: "",
    galleryImages: [],
    galleryVideos: [],
    specifications: {
      motorType: "",
      horsepower: "",
      reversor: "",
      length: "",
      width: "",
      draft: "",
      passengerCapacity: "",
      crewCapacity: "",
      hullMaterial: "",
      year: "",
      location: "",
      dddPhone: "",
    },
    highlights: [],
    isDocumented: false,
    seller: {
      name: "",
      phone: "",
      whatsapp: "",
    },
    notes: "",
  };

  const [formData, setFormData] = useState<FormData>(defaultFormData);

  // Check if user is admin
  useEffect(() => {
    if (!user?.isAdmin) {
      navigate("/");
    } else {
      loadBoats();
    }
  }, [user, navigate]);

  // Auto-refresh products when page comes into focus or periodically
  useEffect(() => {
    const handleFocus = () => {
      loadBoats();
    };

    window.addEventListener("focus", handleFocus);
    const interval = setInterval(loadBoats, 5000); // Refresh every 5 seconds

    return () => {
      window.removeEventListener("focus", handleFocus);
      clearInterval(interval);
    };
  }, []);

  const loadBoats = async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/products");
      if (!response.ok) throw new Error("Falha ao carregar produtos");
      const data = await response.json();
      setBoats(data.boats || []);
    } catch (error) {
      setMessage({ type: "error", text: "Erro ao carregar produtos" });
    } finally {
      setLoading(false);
    }
  };

  const handleCreateOrUpdate = async () => {
    if (!formData.title || !formData.price || !formData.category || !formData.mainImage) {
      setMessage({ type: "error", text: "Preench a todos os campos obrigatórios" });
      return;
    }

    try {
      const payload = {
        ...formData,
        price: Number(formData.price),
        galleryVideos: (formData.galleryVideos || []).filter((url) => url.trim()),
        specifications: {
          ...formData.specifications,
          horsepower: Number(formData.specifications.horsepower) || 0,
          length: Number(formData.specifications.length) || 0,
          width: Number(formData.specifications.width) || 0,
          draft: Number(formData.specifications.draft) || 0,
          passengerCapacity: Number(formData.specifications.passengerCapacity) || 0,
          crewCapacity: Number(formData.specifications.crewCapacity) || 0,
          year: Number(formData.specifications.year) || new Date().getFullYear(),
        },
      };

      if (editingId) {
        const response = await fetch(`/api/products/${editingId}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer admin-token",
          },
          body: JSON.stringify(payload),
        });

        if (!response.ok) throw new Error("Falha ao atualizar produto");
        setMessage({ type: "success", text: "Produto atualizado com sucesso!" });
        await loadBoats();
      } else {
        const response = await fetch("/api/products", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer admin-token",
          },
          body: JSON.stringify(payload),
        });

        if (!response.ok) throw new Error("Falha ao criar produto");
        setMessage({ type: "success", text: "Produto criado com sucesso!" });
        await loadBoats();
      }

      setFormData(defaultFormData);
      setEditingId(null);
      setShowForm(false);
    } catch (error) {
      setMessage({ type: "error", text: "Erro ao salvar produto" });
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Tem certeza que deseja deletar este produto?")) return;

    try {
      const response = await fetch(`/api/products/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: "Bearer admin-token",
        },
      });

      if (!response.ok) throw new Error("Falha ao deletar produto");
      setMessage({ type: "success", text: "Produto deletado com sucesso!" });
      await loadBoats();
    } catch (error) {
      setMessage({ type: "error", text: "Erro ao deletar produto" });
    }
  };

  const handleEdit = (boat: Boat) => {
    setFormData({
      title: boat.title,
      price: boat.price,
      description: boat.description,
      category: boat.category,
      mainImage: boat.mainImage,
      galleryImages: boat.galleryImages || [],
      galleryVideos: boat.galleryVideos || [],
      specifications: boat.specifications,
      highlights: boat.highlights || [],
      isDocumented: boat.isDocumented,
      seller: boat.seller,
      notes: boat.questions?.length ? boat.questions[0]?.answer || "" : "",
    });
    setEditingId(boat.id);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData(defaultFormData);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <Button
            variant="outline"
            onClick={() => navigate("/")}
            className="mb-4 flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar para Página Inicial
          </Button>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Painel Administrativo</h1>
          <p className="text-gray-600">Gerencie produtos, barcos, motores e peças</p>
        </div>

        {/* Messages */}
        {message && (
          <div
            className={`mb-6 p-4 rounded-lg flex items-start gap-3 ${
              message.type === "success"
                ? "bg-green-50 border border-green-200"
                : "bg-red-50 border border-red-200"
            }`}
          >
            <AlertCircle
              className={`h-5 w-5 mt-0.5 flex-shrink-0 ${
                message.type === "success" ? "text-green-600" : "text-red-600"
              }`}
            />
            <p className={message.type === "success" ? "text-green-800" : "text-red-800"}>
              {message.text}
            </p>
          </div>
        )}

        {/* Add New Product Button */}
        <div className="mb-8">
          <Button
            onClick={() => setShowForm(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            <Plus className="w-4 h-4 mr-2" />
            Novo Produto
          </Button>
        </div>

        {/* Products Table */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-100 border-b">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                    Título
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                    Categoria
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                    Preço
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                    Ações
                  </th>
                </tr>
              </thead>
              <tbody>
                {boats.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                      Nenhum produto cadastrado ainda
                    </td>
                  </tr>
                ) : (
                  boats.map((boat) => (
                    <tr key={boat.id} className="border-b hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">
                        {boat.title}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          {boat.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">
                        R$ {boat.price.toLocaleString("pt-BR")}
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          {boat.status === "disponivel" ? "Disponível" : boat.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm font-medium">
                        <button
                          onClick={() => handleEdit(boat)}
                          className="text-blue-600 hover:text-blue-900 mr-4 inline-flex items-center gap-1"
                        >
                          <Edit2 className="w-4 h-4" />
                          Editar
                        </button>
                        <button
                          onClick={() => handleDelete(boat.id)}
                          className="text-red-600 hover:text-red-900 inline-flex items-center gap-1"
                        >
                          <Trash2 className="w-4 h-4" />
                          Deletar
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Product Form Dialog */}
      <Dialog open={showForm} onOpenChange={handleCloseForm}>
        <DialogContent className="max-w-4xl max-h-screen overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingId ? "Editar Produto" : "Novo Produto"}
            </DialogTitle>
            <DialogDescription>
              {editingId ? "Atualize os detalhes do produto" : "Crie um novo produto"}
            </DialogDescription>
          </DialogHeader>

          <div className="grid grid-cols-2 gap-4 py-4">
            {/* Basic Info */}
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Título *
              </label>
              <Input
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="Ex: B/M Poderoso - 200 Passageiros"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Preço (R$) *
              </label>
              <Input
                type="number"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                placeholder="250000"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Categoria *
              </label>
              <Select
                value={formData.category}
                onValueChange={(value) => setFormData({ ...formData, category: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecione uma categoria" />
                </SelectTrigger>
                <SelectContent>
                  {BOAT_CATEGORIES.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Descrição *
              </label>
              <Textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Descreva o produto"
                rows={3}
              />
            </div>

            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Imagem Principal (URL) *
              </label>
              <Input
                value={formData.mainImage}
                onChange={(e) => setFormData({ ...formData, mainImage: e.target.value })}
                placeholder="https://..."
              />
            </div>

            {/* Specifications */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tipo de Motor
              </label>
              <Input
                value={formData.specifications.motorType}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    specifications: {
                      ...formData.specifications,
                      motorType: e.target.value,
                    },
                  })
                }
                placeholder="Ex: Cummins"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Potência (HP)
              </label>
              <Input
                type="number"
                value={formData.specifications.horsepower}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    specifications: {
                      ...formData.specifications,
                      horsepower: e.target.value,
                    },
                  })
                }
                placeholder="280"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Comprimento (m)</label>
              <Input
                type="number"
                step="0.1"
                value={formData.specifications.length}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    specifications: {
                      ...formData.specifications,
                      length: e.target.value,
                    },
                  })
                }
                placeholder="18.5"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Largura (m)</label>
              <Input
                type="number"
                step="0.1"
                value={formData.specifications.width}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    specifications: {
                      ...formData.specifications,
                      width: e.target.value,
                    },
                  })
                }
                placeholder="5.2"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Ano</label>
              <Input
                type="number"
                value={formData.specifications.year}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    specifications: {
                      ...formData.specifications,
                      year: e.target.value,
                    },
                  })
                }
                placeholder="2023"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Capacidade de Passageiros
              </label>
              <Input
                type="number"
                value={formData.specifications.passengerCapacity}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    specifications: {
                      ...formData.specifications,
                      passengerCapacity: e.target.value,
                    },
                  })
                }
                placeholder="200"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Localização</label>
              <Input
                value={formData.specifications.location}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    specifications: {
                      ...formData.specifications,
                      location: e.target.value,
                    },
                  })
                }
                placeholder="Manaus, AM"
              />
            </div>

            {/* Seller Info */}
            <div className="col-span-2">
              <h3 className="font-semibold text-gray-900 mb-3">Informações do Vendedor</h3>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nome do Vendedor
              </label>
              <Input
                value={formData.seller.name}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    seller: { ...formData.seller, name: e.target.value },
                  })
                }
                placeholder="NB Consultoria"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Telefone</label>
              <Input
                value={formData.seller.phone}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    seller: { ...formData.seller, phone: e.target.value },
                  })
                }
                placeholder="92 99284-7822"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">WhatsApp</label>
              <Input
                value={formData.seller.whatsapp}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    seller: { ...formData.seller, whatsapp: e.target.value },
                  })
                }
                placeholder="92 99284-7822"
              />
            </div>

            <div>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={formData.isDocumented}
                  onChange={(e) => setFormData({ ...formData, isDocumented: e.target.checked })}
                  className="w-4 h-4"
                />
                <span className="text-sm font-medium text-gray-700">Documentado</span>
              </label>
            </div>

            {/* Media Section */}
            <div className="col-span-2">
              <h3 className="font-semibold text-gray-900 mb-3">Mídia e Vídeos</h3>
            </div>

            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                URLs de Vídeos (uma por linha)
              </label>
              <Textarea
                value={(formData.galleryVideos || []).join("\n")}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    galleryVideos: e.target.value
                      .split("\n")
                      .filter((url) => url.trim()),
                  })
                }
                placeholder="https://exemplo.com/video1.mp4&#10;https://exemplo.com/video2.mp4"
                rows={3}
              />
              <p className="text-xs text-gray-500 mt-1">
                Cole URLs de vídeos, uma por linha. Deixe em branco se não tiver vídeos.
              </p>
            </div>

            {/* Notes Section */}
            <div className="col-span-2">
              <h3 className="font-semibold text-gray-900 mb-3">Observações</h3>
            </div>

            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Observações e Detalhes Adicionais
              </label>
              <Textarea
                value={formData.notes || ""}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Adicione observações, histórico de manutenção, características especiais, etc."
                rows={4}
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t">
            <Button variant="outline" onClick={handleCloseForm}>
              Cancelar
            </Button>
            <Button onClick={handleCreateOrUpdate} className="bg-blue-600 hover:bg-blue-700">
              {editingId ? "Atualizar" : "Criar"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
