import { Link, useLocation } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Truck } from "lucide-react";

export default function PaymentSuccess() {
  const location = useLocation();
  const { amount, orderId } = (location.state as any) || {
    amount: 0,
    orderId: null,
  };

  return (
    <Layout>
      <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4">
        <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-8 text-center">
          {/* Success Icon */}
          <CheckCircle2 className="w-20 h-20 text-green-600 mx-auto mb-6" />

          {/* Title */}
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Pagamento Realizado!
          </h1>

          {/* Message */}
          <p className="text-gray-600 mb-6">
            Sua compra foi processada com sucesso. O vendedor será notificado
            sobre seu interesse.
          </p>

          {/* Order Info */}
          {orderId && (
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-6">
              <p className="text-sm text-purple-900 mb-1">
                <strong>Número do Pedido:</strong>
              </p>
              <p className="font-mono text-lg font-bold text-purple-900">
                {orderId}
              </p>
            </div>
          )}

          {/* Amount */}
          {amount > 0 && (
            <div className="bg-green-50 rounded-lg p-4 mb-6">
              <p className="text-sm text-gray-600">Valor Pago</p>
              <p className="text-3xl font-bold text-green-600">
                R$ {amount.toLocaleString("pt-BR")}
              </p>
            </div>
          )}

          {/* Info */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <p className="text-sm text-blue-900">
              <strong>Próximos Passos:</strong> Você já pode acompanhar seu
              pedido na seção "Meus Pedidos". O vendedor entrará em contato com
              você em breve via email ou WhatsApp para finalizar os detalhes da
              transação.
            </p>
          </div>

          {/* Buttons */}
          <div className="space-y-3">
            <Link to="/orders" className="block">
              <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold flex items-center justify-center gap-2">
                <Truck className="w-5 h-5" />
                Acompanhar Pedido
              </Button>
            </Link>
            <Link to="/" className="block">
              <Button className="w-full bg-blue-900 hover:bg-blue-800 text-white font-semibold">
                Voltar ao Início
              </Button>
            </Link>
            <Link to="/listings" className="block">
              <Button variant="outline" className="w-full">
                Continuar Procurando
              </Button>
            </Link>
          </div>

          {/* Contact Info */}
          <div className="mt-6 p-4 bg-gray-50 rounded-lg text-sm">
            <p className="text-gray-600 mb-2">Precisa de ajuda?</p>
            <a
              href="https://wa.me/5592992847822"
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-600 hover:text-green-700 font-medium"
            >
              📱 Fale com a gente no WhatsApp
            </a>
          </div>
        </div>
      </div>
    </Layout>
  );
}
