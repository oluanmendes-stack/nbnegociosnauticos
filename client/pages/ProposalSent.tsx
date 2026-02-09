import { Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";

export default function ProposalSent() {
  return (
    <Layout>
      <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4">
        <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-8 text-center">
          {/* Success Icon */}
          <CheckCircle2 className="w-20 h-20 text-orange-500 mx-auto mb-6" />

          {/* Title */}
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Proposta Enviada!
          </h1>

          {/* Message */}
          <p className="text-gray-600 mb-6">
            Sua proposta foi enviada com sucesso para o vendedor. Ele analisará
            e entrará em contato com você em breve.
          </p>

          {/* Info Boxes */}
          <div className="space-y-3 mb-6">
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
              <p className="text-sm font-medium text-orange-900">
                ⏱️ Tempo de Resposta: 24-48 horas
              </p>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-blue-900">
                📧 Você receberá uma notificação por email quando o vendedor
                responder
              </p>
            </div>
          </div>

          {/* Buttons */}
          <div className="space-y-3">
            <Link to="/" className="block">
              <Button className="w-full bg-blue-900 hover:bg-blue-800 text-white font-semibold">
                Voltar ao Início
              </Button>
            </Link>
            <Link to="/listings" className="block">
              <Button variant="outline" className="w-full">
                Ver Mais Embarcações
              </Button>
            </Link>
          </div>

          {/* Contact Info */}
          <div className="mt-6 p-4 bg-gray-50 rounded-lg text-sm">
            <p className="text-gray-600 mb-2">Dúvidas sobre sua proposta?</p>
            <a
              href="https://wa.me/5592992847822"
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-600 hover:text-green-700 font-medium"
            >
              📱 Entre em contato via WhatsApp
            </a>
          </div>
        </div>
      </div>
    </Layout>
  );
}
