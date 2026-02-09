import { ReactNode } from "react";
import { Header } from "./Header";
import { WhatsAppButton } from "./WhatsAppButton";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>{children}</main>
      <WhatsAppButton />
      <footer className="bg-blue-900 text-white mt-16">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold mb-4">Sobre NB Consultoria</h3>
              <p className="text-blue-100 text-sm">
                Especializada em venda e consultoria de embarcações na região
                Amazônica.
              </p>
            </div>
            <div>
              <h3 className="font-bold mb-4">Contato</h3>
              <p className="text-blue-100 text-sm">
                📱 (92) 99284-7822
                <br />
                📧 contato@nbconsultoria.com
                <br />
                📍 Manaus, Amazonas
              </p>
            </div>
            <div>
              <h3 className="font-bold mb-4">Links Úteis</h3>
              <ul className="text-blue-100 text-sm space-y-2">
                <li>
                  <a href="#" className="hover:text-white">
                    Sobre
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Privacidade
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Termos
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Redes Sociais</h3>
              <ul className="text-blue-100 text-sm space-y-2">
                <li>
                  <a
                    href="https://www.instagram.com/rainha.das.embarcacoes?igsh=MWxuZHd1dzkxY25qbg=="
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white"
                  >
                    Instagram
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-blue-800 pt-8 text-center text-blue-100 text-sm">
            <p>
              &copy; 2024 NB Consultoria Náutica. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
