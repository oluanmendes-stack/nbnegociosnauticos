import { useState, useEffect } from "react";
import type { Order, OrderStatus } from "@shared/api";

const ORDERS_KEY = "orders";

export function useOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load orders from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(ORDERS_KEY);
      if (stored) {
        setOrders(JSON.parse(stored));
      }
    } catch (error) {
      console.error("Failed to load orders:", error);
    }
    setIsLoaded(true);
  }, []);

  // Save orders to localStorage whenever they change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    }
  }, [orders, isLoaded]);

  const createOrder = (
    userId: string,
    boatId: string,
    boatTitle: string,
    price: number,
  ) => {
    const newOrder: Order = {
      id: `PED-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 10000)).padStart(4, "0")}`,
      userId,
      items: [
        {
          id: boatId,
          boatId,
          title: boatTitle,
          price,
          quantity: 1,
        },
      ],
      status: "confirmado",
      totalAmount: price,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      estimatedDelivery: new Date(
        Date.now() + 30 * 24 * 60 * 60 * 1000,
      ).toISOString(),
      trackingNumber: `BR${new Date().getFullYear()}${String(Math.floor(Math.random() * 10000000)).padStart(7, "0")}`,
      notes: "Pedido confirmado. Aguardando processamento.",
    };

    setOrders((prev) => [newOrder, ...prev]);
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId
          ? { ...order, status, updatedAt: new Date().toISOString() }
          : order,
      ),
    );
  };

  const getUserOrders = (userId: string) => {
    return orders.filter((order) => order.userId === userId);
  };

  const getOrder = (orderId: string) => {
    return orders.find((order) => order.id === orderId);
  };

  return {
    orders,
    createOrder,
    updateOrderStatus,
    getUserOrders,
    getOrder,
  };
}
