import { useState } from "react";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AlertCircle } from "lucide-react";

export default function Sell() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    price: "",
    description: "",
    motorType: "",
    horsepower: "",
    length: "",
    width: "",
    draft: "",
    passengerCapacity: "",
    crewCapacity: "",
    hullMaterial: "",
    year: "",
    sellerName: "",
    sellerPhone: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send data to the server
    console.log("Form data:", formData);
    alert("Anúncio criado com sucesso! (Mock)");
  };

  const isStepValid = () => {
    if (step === 1) {
      return formData.title && formData.category && formData.price;
    }
    if (step === 2) {
      return (
        formData.motorType &&
        formData.horsepower &&
        formData.length &&
        formData.hullMaterial
      );
    }
    if (step === 3) {
      return formData.sellerName && formData.sellerPhone;
    }
    return true;
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Venda sua Embarcação
          </h1>
          <p className="text-gray-600">
            Alcance milhares de compradores em poucos minutos
          </p>
        </div>

        {/* Info Box */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8 flex gap-3">
          <AlertCircle className="w-5 h-5 text-blue-900 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm text-blue-900">
              <strong>Dica:</strong> Forneça informações detalhadas e fotos de
              alta qualidade para aumentar as chances de venda rápida.
            </p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Step Indicator */}
          <div className="flex gap-2 mb-8">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`flex-1 h-2 rounded-full transition-colors ${
                  s <= step ? "bg-blue-900" : "bg-gray-300"
                }`}
              />
            ))}
          </div>

          {/* Step 1: Basic Info */}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Informações Básicas
                </h2>
                <p className="text-gray-600 mb-6">
                  Comece com o essencial sobre sua embarcação
                </p>
              </div>

              <div>
                <Label htmlFor="title">Título do Anúncio *</Label>
                <Input
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Ex: B/M Poderoso - 200 Passageiros"
                  required
                />
              </div>

              <div>
                <Label htmlFor="category">Categoria *</Label>
                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900"
                  required
                >
                  <option value="">Selecione uma categoria</option>
                  <option value="lanchas">Lanchas</option>
                  <option value="barcos-passageiros">
                    Barcos de Passageiros
                  </option>
                  <option value="motores">Motores</option>
                  <option value="pecas">Peças</option>
                </select>
              </div>

              <div>
                <Label htmlFor="price">Preço (R$) *</Label>
                <Input
                  id="price"
                  name="price"
                  type="number"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="0,00"
                  required
                />
              </div>

              <div>
                <Label htmlFor="description">Descrição</Label>
                <Textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Descreva detalhes importantes sobre a embarcação..."
                  rows={5}
                />
              </div>
            </div>
          )}

          {/* Step 2: Specifications */}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Especificações Técnicas
                </h2>
                <p className="text-gray-600 mb-6">
                  Detalhes importantes para interessados
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="motorType">Tipo de Motor *</Label>
                  <select
                    id="motorType"
                    name="motorType"
                    value={formData.motorType}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    required
                  >
                    <option value="">Selecione</option>
                    <option value="MWM">MWM</option>
                    <option value="Cummins">Cummins</option>
                    <option value="Outros">Outros</option>
                  </select>
                </div>

                <div>
                  <Label htmlFor="horsepower">Potência (HP) *</Label>
                  <Input
                    id="horsepower"
                    name="horsepower"
                    type="number"
                    value={formData.horsepower}
                    onChange={handleChange}
                    placeholder="Ex: 280"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="length">Comprimento (metros) *</Label>
                  <Input
                    id="length"
                    name="length"
                    type="number"
                    step="0.1"
                    value={formData.length}
                    onChange={handleChange}
                    placeholder="Ex: 18.5"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="width">Boca/Largura (metros) *</Label>
                  <Input
                    id="width"
                    name="width"
                    type="number"
                    step="0.1"
                    value={formData.width}
                    onChange={handleChange}
                    placeholder="Ex: 5.2"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="draft">Calado (metros)</Label>
                  <Input
                    id="draft"
                    name="draft"
                    type="number"
                    step="0.1"
                    value={formData.draft}
                    onChange={handleChange}
                    placeholder="Ex: 1.3"
                  />
                </div>

                <div>
                  <Label htmlFor="year">Ano</Label>
                  <Input
                    id="year"
                    name="year"
                    type="number"
                    value={formData.year}
                    onChange={handleChange}
                    placeholder="Ex: 2019"
                  />
                </div>

                <div>
                  <Label htmlFor="passengerCapacity">
                    Capacidade (Passageiros)
                  </Label>
                  <Input
                    id="passengerCapacity"
                    name="passengerCapacity"
                    type="number"
                    value={formData.passengerCapacity}
                    onChange={handleChange}
                    placeholder="Ex: 200"
                  />
                </div>

                <div>
                  <Label htmlFor="crewCapacity">Tripulação</Label>
                  <Input
                    id="crewCapacity"
                    name="crewCapacity"
                    type="number"
                    value={formData.crewCapacity}
                    onChange={handleChange}
                    placeholder="Ex: 4"
                  />
                </div>

                <div>
                  <Label htmlFor="hullMaterial">Material do Casco *</Label>
                  <select
                    id="hullMaterial"
                    name="hullMaterial"
                    value={formData.hullMaterial}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    required
                  >
                    <option value="">Selecione</option>
                    <option value="Alumínio">Alumínio</option>
                    <option value="Madeira">Madeira</option>
                    <option value="Fibra">Fibra</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Contact Info */}
          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Informações de Contato
                </h2>
                <p className="text-gray-600 mb-6">
                  Como os compradores poderão entrar em contato
                </p>
              </div>

              <div>
                <Label htmlFor="sellerName">Seu Nome *</Label>
                <Input
                  id="sellerName"
                  name="sellerName"
                  value={formData.sellerName}
                  onChange={handleChange}
                  placeholder="Ex: Nadyene Barros"
                  required
                />
              </div>

              <div>
                <Label htmlFor="sellerPhone">WhatsApp / Telefone *</Label>
                <Input
                  id="sellerPhone"
                  name="sellerPhone"
                  value={formData.sellerPhone}
                  onChange={handleChange}
                  placeholder="(92) 99284-7822"
                  required
                />
              </div>

              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <p className="text-sm text-green-900">
                  ✓ Seus dados de contato estarão visíveis apenas para
                  interessados em sua embarcação
                </p>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3 justify-between">
            <Button
              type="button"
              variant="outline"
              onClick={() => setStep(Math.max(1, step - 1))}
              disabled={step === 1}
            >
              Anterior
            </Button>

            {step < 3 ? (
              <Button
                type="button"
                onClick={() => setStep(step + 1)}
                disabled={!isStepValid()}
                className="bg-blue-900 hover:bg-blue-800"
              >
                Próximo
              </Button>
            ) : (
              <Button type="submit" className="bg-green-600 hover:bg-green-700">
                Publicar Anúncio
              </Button>
            )}
          </div>
        </form>
      </div>
    </Layout>
  );
}
