import { useState, useEffect } from "react";
import { Layout } from "@/components/Layout";
import { useAuth } from "@/lib/auth-context";
import { useOrders } from "@/lib/use-orders";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Package,
  CheckCircle,
  Clock,
  Truck,
  Home,
  AlertCircle,
  ChevronDown,
} from "lucide-react";
import type { Order, OrderStatus } from "@shared/api";

const ORDER_STATUSES: Record<
  OrderStatus,
  { label: string; color: string; icon: React.ReactNode }
> = {
  pendente: {
    label: "Pendente",
    color: "bg-yellow-100 text-yellow-800",
    icon: <Clock className="w-5 h-5" />,
  },
  confirmado: {
    label: "Confirmado",
    color: "bg-blue-100 text-blue-800",
    icon: <CheckCircle className="w-5 h-5" />,
  },
  processando: {
    label: "Processando",
    color: "bg-purple-100 text-purple-800",
    icon: <Package className="w-5 h-5" />,
  },
  enviado: {
    label: "Enviado",
    color: "bg-indigo-100 text-indigo-800",
    icon: <Truck className="w-5 h-5" />,
  },
  entregue: {
    label: "Entregue",
    color: "bg-green-100 text-green-800",
    icon: <Home className="w-5 h-5" />,
  },
  cancelado: {
    label: "Cancelado",
    color: "bg-red-100 text-red-800",
    icon: <AlertCircle className="w-5 h-5" />,
  },
};

function OrderTimeline({ status }: { status: OrderStatus }) {
  const statuses: OrderStatus[] = [
    "pendente",
    "confirmado",
    "processando",
    "enviado",
    "entregue",
  ];
  const currentIndex = statuses.indexOf(status);

  return (
    <div className="flex items-center gap-2 mb-4">
      {statuses.map((s, idx) => (
        <div key={s} className="flex items-center">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
              idx <= currentIndex
                ? "bg-blue-900 text-white"
                : "bg-gray-200 text-gray-600"
            }`}
          >
            {idx + 1}
          </div>
          {idx < statuses.length - 1 && (
            <div
              className={`w-12 h-1 mx-1 ${
                idx < currentIndex ? "bg-blue-900" : "bg-gray-200"
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );
}

export default function Orders() {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const { getUserOrders } = useOrders();
  const [userOrders, setUserOrders] = useState<Order[]>([]);
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    // Fetch user's orders
    if (user) {
      const orders = getUserOrders(user.id);
      setUserOrders(orders);
    }
  }, [isAuthenticated, navigate, user?.id]);

  if (!isAuthenticated) {
    return null;
  }

  return (
    <Layout>
      <div className="min-h-screen bg-gray-50 py-12 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Meus Pedidos
            </h1>
            <p className="text-gray-600">
              Acompanhe o status de seus pedidos e entregas
            </p>
          </div>

          {/* Orders List */}
          {userOrders.length > 0 ? (
            <div className="space-y-4">
              {userOrders.map((order) => (
                <div
                  key={order.id}
                  className="bg-white rounded-lg shadow-md overflow-hidden"
                >
                  {/* Order Header */}
                  <button
                    onClick={() =>
                      setExpandedOrder(
                        expandedOrder === order.id ? null : order.id,
                      )
                    }
                    className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center gap-6 flex-1">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">
                          {order.id}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {new Date(order.createdAt).toLocaleDateString(
                            "pt-BR",
                          )}
                        </p>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          {ORDER_STATUSES[order.status].icon}
                          <Badge
                            className={`${ORDER_STATUSES[order.status].color}`}
                          >
                            {ORDER_STATUSES[order.status].label}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <div className="text-right mr-2">
                      <p className="font-semibold text-gray-900">
                        R${" "}
                        {order.totalAmount.toLocaleString("pt-BR", {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </p>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-gray-400 transition-transform ${
                        expandedOrder === order.id ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {/* Order Details */}
                  {expandedOrder === order.id && (
                    <div className="border-t border-gray-200 px-6 py-4 bg-gray-50">
                      {/* Timeline */}
                      <div className="mb-6">
                        <h4 className="text-sm font-semibold text-gray-900 mb-3">
                          Status do Pedido
                        </h4>
                        <OrderTimeline status={order.status} />
                        {order.notes && (
                          <p className="text-sm text-gray-600">{order.notes}</p>
                        )}
                      </div>

                      {/* Items */}
                      <div className="mb-6">
                        <h4 className="text-sm font-semibold text-gray-900 mb-3">
                          Itens do Pedido
                        </h4>
                        <div className="space-y-2">
                          {order.items.map((item) => (
                            <div
                              key={item.id}
                              className="flex justify-between py-2 border-b border-gray-200 last:border-0"
                            >
                              <div>
                                <p className="font-medium text-gray-900">
                                  {item.title}
                                </p>
                                <p className="text-sm text-gray-600">
                                  Quantidade: {item.quantity}
                                </p>
                              </div>
                              <p className="font-semibold text-gray-900">
                                R${" "}
                                {item.price.toLocaleString("pt-BR", {
                                  minimumFractionDigits: 2,
                                  maximumFractionDigits: 2,
                                })}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Tracking Info */}
                      {order.trackingNumber && (
                        <div className="grid grid-cols-2 gap-4 mb-6">
                          <div>
                            <p className="text-sm text-gray-600 mb-1">
                              Número de Rastreamento
                            </p>
                            <p className="font-mono font-semibold text-gray-900">
                              {order.trackingNumber}
                            </p>
                          </div>
                          {order.estimatedDelivery && (
                            <div>
                              <p className="text-sm text-gray-600 mb-1">
                                Entrega Estimada
                              </p>
                              <p className="font-semibold text-gray-900">
                                {new Date(
                                  order.estimatedDelivery,
                                ).toLocaleDateString("pt-BR")}
                              </p>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Action Buttons */}
                      <div className="flex gap-3">
                        <Button
                          variant="outline"
                          className="flex-1"
                          onClick={() => navigate("/")}
                        >
                          Continuar Comprando
                        </Button>
                        <Button className="flex-1 bg-blue-900 hover:bg-blue-800">
                          Contatar Suporte
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow-md p-12 text-center">
              <Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Nenhum pedido encontrado
              </h3>
              <p className="text-gray-600 mb-6">
                Você ainda não fez nenhuma compra. Explore nosso catálogo e
                encontre o barco perfeito!
              </p>
              <Button
                onClick={() => navigate("/")}
                className="bg-blue-900 hover:bg-blue-800"
              >
                Ir para Catálogo
              </Button>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
