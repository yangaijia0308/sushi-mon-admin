import { useState, useCallback } from "react";

const API_BASE = "/api";

interface ApiState {
  loading: boolean;
  error: string | null;
}

export function useApi() {
  const [state, setState] = useState<ApiState>({ loading: false, error: null });

  const request = useCallback(async <T>(
    url: string,
    options?: RequestInit
  ): Promise<T> => {
    setState((s) => ({ ...s, loading: true, error: null }));
    try {
      const res = await fetch(`${API_BASE}${url}`, {
        headers: { "Content-Type": "application/json" },
        ...options,
      });
      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}));
        throw new Error(errBody.message || `Request failed: ${res.status}`);
      }
      const data = await res.json();
      setState({ loading: false, error: null });
      return data as T;
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Unknown error";
      setState({ loading: false, error: message });
      throw err;
    }
  }, []);

  const fetchMenu = useCallback(() => request<MenuItem[]>("/menu"), [request]);

  const updateMenuItem = useCallback(
    (id: string, data: Partial<MenuItem>) =>
      request<MenuItem>(`/menu/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      }),
    [request]
  );

  const resetMenu = useCallback(
    () => request<MenuItem[]>("/menu/reset", { method: "POST" }),
    [request]
  );

  const fetchOrders = useCallback(() => request<Order[]>("/orders"), [request]);

  const updateOrderStatus = useCallback(
    (id: string, status: OrderStatus) =>
      request<Order>(`/orders/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      }),
    [request]
  );

  const deleteOrder = useCallback(
    (id: string) =>
      request<void>(`/orders/${id}`, { method: "DELETE" }),
    [request]
  );

  const adminLogin = useCallback(
    (password: string) =>
      request<{ success: boolean }>("/auth/admin", {
        method: "POST",
        body: JSON.stringify({ password }),
      }),
    [request]
  );

  return {
    ...state,
    fetchMenu,
    updateMenuItem,
    resetMenu,
    fetchOrders,
    updateOrderStatus,
    deleteOrder,
    adminLogin,
  };
}

// Types matching the API
type LocalizedText = Record<string, string>;

interface MenuItem {
  id: string;
  categoryId: string;
  name: LocalizedText;
  description: LocalizedText;
  price: number;
  image: LocalizedText;
  spicy: boolean;
  isNew: boolean;
  popular: boolean;
  allergens: string[];
  displayOrder: number;
  available: boolean;
  stock: number;
}

type OrderStatus = "pending" | "confirmed" | "preparing" | "ready" | "completed" | "cancelled";

interface CartItem {
  menuItemId: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  specialInstructions: string;
}

interface Order {
  id: string;
  pickupType: string;
  customerName: string;
  phone: string;
  email: string;
  address: string;
  notes: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  total: number;
  status: OrderStatus;
  createdAt: string;
  updatedAt?: string;
}
