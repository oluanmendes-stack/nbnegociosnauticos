import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { mockBoats } from "@/lib/mock-data";
import { useAuth } from "@/lib/auth-context";
import { useOrders } from "@/lib/use-orders";
import { AlertCircle, CreditCard, Lock } from "lucide-react";

export default function Checkout() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const { createOrder } = useOrders();
  const boat = mockBoats.find((b) => b.id === id);

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [paymentData, setPaymentData] = useState({
    cardName: "",
    cardNumber: "",
    expiryDate: "",
    cvv: "",
  });
  const [proposalData, setProposalData] = useState({
    proposedPrice: "",
    message: "",
  });

  if (!isAuthenticated) {
    return (
      <Layout>
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
            <AlertCircle className="w-16 h-16 text-blue-900 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Faça login para continuar
            </h1>
            <p className="text-gray-600 mb-6">
              Você precisa estar autenticado para finalizar a compra.
            </p>
            <div className="flex gap-3 justify-center">
              <Link to="/login">
                <Button className="bg-blue-900 hover:bg-blue-800">
                  Entrar
                </Button>
              </Link>
              <Link to="/register">
                <Button variant="outline">Cadastrar-se</Button>
              </Link>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  if (!boat) {
    return (
      <Layout>
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
            <h1 className="text-2xl font-bold text-gray-900">
              Embarcação não encontrada
            </h1>
          </div>
        </div>
      </Layout>
    );
  }

  const handlePaymentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    let formattedValue = value;

    // Format card number
    if (name === "cardNumber") {
      formattedValue = value
        .replace(/\s/g, "")
        .replace(/(\d{4})/g, "$1 ")
        .trim();
    }

    // Format expiry date
    if (name === "expiryDate") {
      formattedValue = value.replace(/\D/g, "");
      if (formattedValue.length >= 2) {
        formattedValue =
          formattedValue.slice(0, 2) + "/" + formattedValue.slice(2, 4);
      }
    }

    // Format CVV
    if (name === "cvv") {
      formattedValue = value.replace(/\D/g, "").slice(0, 4);
    }

    setPaymentData((prev) => ({ ...prev, [name]: formattedValue }));
  };

  const handleProposalChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setProposalData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // Validate card data
      if (
        !paymentData.cardName ||
        !paymentData.cardNumber ||
        !paymentData.expiryDate ||
        !paymentData.cvv
      ) {
        setError("Por favor, preencha todos os dados do cartão.");
        return;
      }

      // In production, this would call a backend endpoint to process payment via Stripe
      // For demo, we'll simulate successful payment
      console.log("Processing payment for boat:", boat.id);
      console.log("Payment data:", paymentData);

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Create order after successful payment
      if (user && boat) {
        const newOrder = createOrder(user.id, boat.id, boat.title, boat.price);

        // Success - navigate to payment success with order info
        navigate("/payment-success", {
          state: {
            boatId: boat.id,
            amount: boat.price,
            orderId: newOrder.id,
          },
        });
      }
    } catch (err) {
      setError("Erro ao processar pagamento. Tente novamente.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleProposalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (!proposalData.proposedPrice) {
        setError("Por favor, informe o valor da proposta.");
        return;
      }

      console.log("Sending proposal:", proposalData);

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      navigate("/proposal-sent", { state: { boatId: boat.id } });
    } catch (err) {
      setError("Erro ao enviar proposta. Tente novamente.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Step Indicator */}
            <div className="flex gap-2 mb-8">
              {[1, 2].map((s) => (
                <div
                  key={s}
                  className={`flex-1 h-2 rounded-full transition-colors ${
                    s <= step ? "bg-blue-900" : "bg-gray-300"
                  }`}
                />
              ))}
            </div>

            {/* Error Alert */}
            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex gap-3">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-red-700">{error}</p>
              </div>
            )}

            {/* Step 1: Choose Payment Method */}
            {step === 1 && (
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-6">
                  Escolha uma opção
                </h2>

                <div className="space-y-4">
                  {/* Direct Purchase Option */}
                  <button
                    onClick={() => setStep(2)}
                    className="w-full p-4 border-2 border-gray-300 rounded-lg hover:border-blue-900 hover:bg-blue-50 transition-colors text-left"
                  >
                    <div className="flex items-center gap-4">
                      <CreditCard className="w-8 h-8 text-blue-900" />
                      <div>
                        <h3 className="font-semibold text-gray-900">
                          Compra Direta
                        </h3>
                        <p className="text-sm text-gray-600">
                          Pagar R$ {boat.price.toLocaleString("pt-BR")} com
                          cartão de crédito
                        </p>
                      </div>
                    </div>
                  </button>

                  {/* Make a Proposal Option */}
                  <button
                    onClick={() => setStep(3)}
                    className="w-full p-4 border-2 border-gray-300 rounded-lg hover:border-orange-500 hover:bg-orange-50 transition-colors text-left"
                  >
                    <div className="flex items-center gap-4">
                      <Lock className="w-8 h-8 text-orange-500" />
                      <div>
                        <h3 className="font-semibold text-gray-900">
                          Fazer Proposta
                        </h3>
                        <p className="text-sm text-gray-600">
                          Enviar uma oferta alternativa ao vendedor
                        </p>
                      </div>
                    </div>
                  </button>

                  {/* WhatsApp Contact */}
                  <button
                    onClick={() => {
                      const message = `Olá! Gostaria de mais informações sobre: ${boat.title}`;
                      window.open(
                        `https://wa.me/5592992847822?text=${encodeURIComponent(message)}`,
                        "_blank",
                      );
                    }}
                    className="w-full p-4 border-2 border-gray-300 rounded-lg hover:border-green-600 hover:bg-green-50 transition-colors text-left"
                  >
                    <div className="flex items-center gap-4">
                      <span className="text-3xl">💬</span>
                      <div>
                        <h3 className="font-semibold text-gray-900">
                          Contato via WhatsApp
                        </h3>
                        <p className="text-sm text-gray-600">
                          Fale diretamente com o vendedor
                        </p>
                      </div>
                    </div>
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Payment Form */}
            {step === 2 && (
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-6">
                  Dados do Cartão
                </h2>

                <form onSubmit={handlePaymentSubmit} className="space-y-6">
                  {/* Cardholder Name */}
                  <div>
                    <Label htmlFor="cardName">Nome do Titular</Label>
                    <Input
                      id="cardName"
                      name="cardName"
                      value={paymentData.cardName}
                      onChange={handlePaymentChange}
                      placeholder="João Silva"
                      required
                    />
                  </div>

                  {/* Card Number */}
                  <div>
                    <Label htmlFor="cardNumber">Número do Cartão</Label>
                    <Input
                      id="cardNumber"
                      name="cardNumber"
                      value={paymentData.cardNumber}
                      onChange={handlePaymentChange}
                      placeholder="4532 1234 5678 9010"
                      maxLength={19}
                      required
                    />
                  </div>

                  {/* Expiry & CVV */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="expiryDate">Validade</Label>
                      <Input
                        id="expiryDate"
                        name="expiryDate"
                        value={paymentData.expiryDate}
                        onChange={handlePaymentChange}
                        placeholder="MM/AA"
                        maxLength={5}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="cvv">CVV</Label>
                      <Input
                        id="cvv"
                        name="cvv"
                        value={paymentData.cvv}
                        onChange={handlePaymentChange}
                        placeholder="123"
                        maxLength={4}
                        required
                      />
                    </div>
                  </div>

                  {/* Terms */}
                  <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <input
                      type="checkbox"
                      id="terms"
                      defaultChecked
                      className="w-4 h-4 mt-1"
                    />
                    <label htmlFor="terms" className="text-sm text-gray-600">
                      Aceito os termos de pagamento e autorizações de cobrança
                    </label>
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-3">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setStep(1)}
                    >
                      Voltar
                    </Button>
                    <Button
                      type="submit"
                      disabled={loading}
                      className="flex-1 bg-blue-900 hover:bg-blue-800 text-white font-semibold"
                    >
                      {loading
                        ? "Processando..."
                        : `Pagar R$ ${boat.price.toLocaleString("pt-BR")}`}
                    </Button>
                  </div>
                </form>
              </div>
            )}

            {/* Step 3: Proposal Form */}
            {step === 3 && (
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-6">
                  Fazer Proposta
                </h2>

                <form onSubmit={handleProposalSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="proposedPrice">
                      Valor da Proposta (R$)
                    </Label>
                    <Input
                      id="proposedPrice"
                      name="proposedPrice"
                      type="number"
                      value={proposalData.proposedPrice}
                      onChange={handleProposalChange}
                      placeholder="0,00"
                      required
                    />
                    <p className="text-sm text-gray-600 mt-2">
                      Preço de tabela: R$ {boat.price.toLocaleString("pt-BR")}
                    </p>
                  </div>

                  <div>
                    <Label htmlFor="message">Mensagem (Opcional)</Label>
                    <textarea
                      id="message"
                      name="message"
                      value={proposalData.message}
                      onChange={handleProposalChange}
                      placeholder="Deixe uma mensagem para o vendedor..."
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900"
                    />
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-3">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setStep(1)}
                    >
                      Voltar
                    </Button>
                    <Button
                      type="submit"
                      disabled={loading}
                      className="flex-1 bg-orange-500 hover:bg-orange-600 text-white font-semibold"
                    >
                      {loading ? "Enviando..." : "Enviar Proposta"}
                    </Button>
                  </div>
                </form>
              </div>
            )}
          </div>

          {/* Sidebar - Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg border border-gray-200 p-6 sticky top-24 h-fit">
              <h3 className="font-bold text-gray-900 mb-4">Resumo do Pedido</h3>

              {/* Boat Info */}
              <div className="mb-4 pb-4 border-b border-gray-200">
                <img
                  src={boat.mainImage}
                  alt={boat.title}
                  className="w-full h-32 object-cover rounded-lg mb-3"
                />
                <p className="font-semibold text-gray-900 text-sm">
                  {boat.title}
                </p>
                <p className="text-xs text-gray-600 mt-1">
                  {boat.specifications.location}
                </p>
              </div>

              {/* Pricing */}
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Valor do Barco</span>
                  <span className="font-medium text-gray-900">
                    R$ {boat.price.toLocaleString("pt-BR")}
                  </span>
                </div>
              </div>

              {/* Total */}
              <div className="border-t border-gray-200 pt-4">
                <div className="flex justify-between">
                  <span className="font-bold text-gray-900">Total</span>
                  <span className="text-2xl font-bold text-blue-900">
                    R$ {boat.price.toLocaleString("pt-BR")}
                  </span>
                </div>
              </div>

              {/* User Info */}
              <div className="mt-4 p-3 bg-gray-50 rounded-lg text-sm">
                <p className="text-gray-600">Comprador</p>
                <p className="font-medium text-gray-900">{user?.name}</p>
                <p className="text-gray-600">{user?.email}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
