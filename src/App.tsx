import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, LogOut, RotateCcw, Trash2, RefreshCw, Globe } from "lucide-react";
import { useLanguageStore } from "@/store/language";
import { useTranslation } from "@/hooks/useTranslation";
import { useApi } from "@/hooks/useApi";
import type { Locale } from "@/i18n/translations";
import { localeNames, localeFlags } from "@/i18n/translations";

type Tab = "menu" | "orders";

type OrderStatus = "pending" | "confirmed" | "preparing" | "ready" | "completed" | "cancelled";

interface MenuItem {
  id: string;
  categoryId: string;
  name: Record<string, string>;
  description: Record<string, string>;
  price: number;
  image: Record<string, string>;
  spicy: boolean;
  isNew: boolean;
  popular: boolean;
  allergens: string[];
  displayOrder: number;
  available: boolean;
  stock: number;
}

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

const AUTH_KEY = "sushimon-admin-auth";

const statusColors: Record<OrderStatus, string> = {
  pending: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  confirmed: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  preparing: "bg-orange-500/20 text-orange-400 border-orange-500/30",
  ready: "bg-green-500/20 text-green-400 border-green-500/30",
  completed: "bg-brand-gold/20 text-brand-gold border-brand-gold/30",
  cancelled: "bg-red-500/20 text-red-400 border-red-500/30",
};

const statusBtnColors: Record<OrderStatus, string> = {
  pending: "bg-yellow-600 hover:bg-yellow-500",
  confirmed: "bg-blue-600 hover:bg-blue-500",
  preparing: "bg-orange-600 hover:bg-orange-500",
  ready: "bg-green-600 hover:bg-green-500",
  completed: "bg-brand-gold hover:bg-brand-gold-light text-brand-black",
  cancelled: "bg-red-600 hover:bg-red-500",
};

const allStatuses: OrderStatus[] = [
  "pending",
  "confirmed",
  "preparing",
  "ready",
  "completed",
  "cancelled",
];

function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

/* ─── Login Screen ─── */
function LoginScreen({ onLogin }: { onLogin: () => void }) {
  const { t } = useTranslation();
  const api = useApi();
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.adminLogin(password);
      sessionStorage.setItem(AUTH_KEY, "true");
      onLogin();
    } catch {
      setError(true);
      setPassword("");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-brand-black px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm rounded-2xl border border-white/10 bg-admin-surface p-8"
      >
        <div className="mb-6 flex flex-col items-center gap-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-gold/10">
            <Lock className="h-7 w-7 text-brand-gold" />
          </div>
          <h1 className="text-2xl font-bold text-brand-white">
            {t.admin.title}
          </h1>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="mb-1 block text-sm text-brand-white/60">
              {t.admin.password}
            </label>
            <input
              ref={inputRef}
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError(false);
              }}
              className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-brand-white placeholder-white/30 outline-none transition focus:border-brand-gold focus:ring-1 focus:ring-brand-gold"
              placeholder="••••••••••"
            />
          </div>

          {error && (
            <p className="text-sm text-red-400">{t.admin.wrongPassword}</p>
          )}

          <button
            type="submit"
            disabled={api.loading}
            className="inline-flex w-full items-center justify-center rounded-lg bg-brand-gold px-8 py-3 text-sm font-semibold uppercase tracking-wider text-brand-black transition hover:bg-brand-gold-light disabled:opacity-50"
          >
            {api.loading ? "..." : t.admin.login}
          </button>
        </form>
      </motion.div>
    </div>
  );
}

/* ─── Inline Edit ─── */
function InlineEdit({
  value,
  onSave,
  label,
}: {
  value: number;
  onSave: (v: number) => void;
  label: string;
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(String(value));
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing) inputRef.current?.select();
  }, [editing]);

  const commit = () => {
    const num = parseFloat(draft);
    if (!isNaN(num) && num >= 0) {
      onSave(num);
    }
    setEditing(false);
  };

  if (editing) {
    return (
      <input
        ref={inputRef}
        type="number"
        min="0"
        step="any"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === "Enter") commit();
          if (e.key === "Escape") setEditing(false);
        }}
        className="w-20 rounded border border-brand-gold bg-white/5 px-2 py-1 text-center text-sm text-brand-white outline-none"
        aria-label={label}
      />
    );
  }

  return (
    <span
      role="button"
      tabIndex={0}
      onClick={() => {
        setDraft(String(value));
        setEditing(true);
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          setDraft(String(value));
          setEditing(true);
        }
      }}
      className="cursor-pointer rounded px-2 py-1 transition hover:bg-white/10"
      title={label}
    >
      {value}
    </span>
  );
}

/* ─── Language Switcher ─── */
function LanguageSwitcher() {
  const { locale } = useTranslation();
  const setLocale = useLanguageStore((s) => s.setLocale);
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-2 text-sm text-brand-white/70 transition hover:border-brand-gold hover:text-brand-gold"
      >
        <Globe className="h-4 w-4" />
        {localeFlags[locale]} {locale.toUpperCase()}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="absolute right-0 top-full z-50 mt-1 overflow-hidden rounded-lg border border-white/10 bg-admin-surface shadow-xl"
          >
            {(["es", "en", "zh"] as Locale[]).map((l) => (
              <button
                key={l}
                onClick={() => {
                  setLocale(l);
                  setOpen(false);
                }}
                className={`flex w-full items-center gap-2 px-4 py-2 text-left text-sm transition hover:bg-white/5 ${
                  locale === l ? "text-brand-gold" : "text-brand-white/70"
                }`}
              >
                {localeFlags[l]} {localeNames[l]}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ─── Menu Management ─── */
function MenuManagement() {
  const { t, locale } = useTranslation();
  const api = useApi();
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);

  const loadMenu = useCallback(async () => {
    try {
      const items = await api.fetchMenu();
      setMenuItems(items);
    } catch {
      // error handled in api state
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadMenu();
  }, [loadMenu]);

  const handleUpdatePrice = async (id: string, price: number) => {
    try {
      const updated = await api.updateMenuItem(id, { price });
      setMenuItems((items) => items.map((i) => (i.id === id ? updated : i)));
    } catch {
      // keep local state
    }
  };

  const handleUpdateStock = async (id: string, stock: number) => {
    try {
      const updated = await api.updateMenuItem(id, { stock });
      setMenuItems((items) => items.map((i) => (i.id === id ? updated : i)));
    } catch {
      // keep local state
    }
  };

  const handleToggleAvailable = async (id: string, currentAvailable: boolean) => {
    try {
      const updated = await api.updateMenuItem(id, { available: !currentAvailable });
      setMenuItems((items) => items.map((i) => (i.id === id ? updated : i)));
    } catch {
      // keep local state
    }
  };

  const handleReset = async () => {
    if (!window.confirm(t.admin.resetConfirm)) return;
    try {
      const items = await api.resetMenu();
      setMenuItems(items);
    } catch {
      // keep local state
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <RefreshCw className="h-6 w-6 animate-spin text-brand-gold" />
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-bold text-brand-gold">
          {t.admin.menuManagement}
        </h2>
        <button
          onClick={handleReset}
          className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-sm text-brand-white/70 transition hover:border-brand-gold hover:text-brand-gold"
        >
          <RotateCcw className="h-4 w-4" />
          {t.admin.resetToDefault}
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-white/10 text-xs uppercase tracking-wider text-brand-white/50">
              <th className="px-3 py-3">{t.admin.image}</th>
              <th className="px-3 py-3">{t.admin.name}</th>
              <th className="px-3 py-3">{t.admin.category}</th>
              <th className="px-3 py-3 text-right">{t.admin.price}</th>
              <th className="px-3 py-3 text-right">{t.admin.stock}</th>
              <th className="px-3 py-3 text-center">{t.admin.status}</th>
            </tr>
          </thead>
          <tbody>
            {menuItems.map((item) => (
              <tr
                key={item.id}
                className="border-b border-white/5 transition hover:bg-white/5"
              >
                <td className="px-3 py-3">
                  <img
                    src={item.image[locale] || item.image.en}
                    alt={item.name[locale] || item.name.en}
                    className="h-16 w-16 rounded-lg object-cover"
                  />
                </td>
                <td className="px-3 py-3 font-medium text-brand-white">
                  {item.name[locale] || item.name.en}
                </td>
                <td className="px-3 py-3 text-brand-white/60">
                  {item.categoryId}
                </td>
                <td className="px-3 py-3 text-right text-brand-gold">
                  <InlineEdit
                    value={item.price}
                    onSave={(v) => handleUpdatePrice(item.id, v)}
                    label={t.admin.edit}
                  />
                </td>
                <td className="px-3 py-3 text-right">
                  <InlineEdit
                    value={item.stock}
                    onSave={(v) => handleUpdateStock(item.id, v)}
                    label={t.admin.edit}
                  />
                </td>
                <td className="px-3 py-3 text-center">
                  <button
                    onClick={() => handleToggleAvailable(item.id, item.available)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      item.available ? "bg-brand-gold" : "bg-white/20"
                    }`}
                    aria-label={item.available ? t.admin.available : t.admin.unavailable}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-brand-black transition-transform ${
                        item.available ? "translate-x-6" : "translate-x-1"
                      }`}
                    />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ─── Order Management ─── */
function OrderManagement() {
  const { t } = useTranslation();
  const api = useApi();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  const loadOrders = useCallback(async () => {
    try {
      const data = await api.fetchOrders();
      setOrders(data);
    } catch {
      // error handled in api state
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadOrders();
    const interval = setInterval(loadOrders, 15000);
    return () => clearInterval(interval);
  }, [loadOrders]);

  const handleStatusChange = async (id: string, status: OrderStatus) => {
    try {
      const updated = await api.updateOrderStatus(id, status);
      setOrders((prev) => prev.map((o) => (o.id === id ? updated : o)));
    } catch {
      // keep local state
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm(t.admin.deleteConfirm)) return;
    try {
      await api.deleteOrder(id);
      setOrders((prev) => prev.filter((o) => o.id !== id));
    } catch {
      // keep local state
    }
  };

  const sorted = [...orders].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <RefreshCw className="h-6 w-6 animate-spin text-brand-gold" />
      </div>
    );
  }

  if (sorted.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-brand-white/40">
        <p className="text-lg">{t.admin.noOrders}</p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-bold text-brand-gold">
          {t.admin.orderManagement}
        </h2>
        <button
          onClick={loadOrders}
          className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-sm text-brand-white/70 transition hover:border-brand-gold hover:text-brand-gold"
        >
          <RefreshCw className="h-4 w-4" />
          Refresh
        </button>
      </div>

      <div className="flex flex-col gap-4">
        {sorted.map((order) => (
          <motion.div
            key={order.id}
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="rounded-xl border border-white/10 bg-admin-surface p-5"
          >
            {/* Header */}
            <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-lg font-bold text-brand-gold">
                  {t.admin.orderId}: {order.id}
                </p>
                <p className="text-sm text-brand-white/50">
                  {formatDate(order.createdAt)}
                </p>
              </div>
              <span
                className={`rounded-full border px-3 py-1 text-xs font-semibold ${statusColors[order.status]}`}
              >
                {t.admin[order.status]}
              </span>
            </div>

            {/* Customer info */}
            <div className="mb-4 grid gap-2 text-sm sm:grid-cols-3">
              <div>
                <span className="text-brand-white/40">{t.admin.customer}: </span>
                <span className="text-brand-white">{order.customerName}</span>
              </div>
              <div>
                <span className="text-brand-white/40">Phone: </span>
                <span className="text-brand-white">{order.phone}</span>
              </div>
              <div>
                <span className="text-brand-white/40">Email: </span>
                <span className="text-brand-white">{order.email}</span>
              </div>
            </div>

            {/* Items */}
            <div className="mb-4">
              <p className="mb-2 text-xs uppercase tracking-wider text-brand-white/40">
                {t.admin.items}
              </p>
              <div className="flex flex-col gap-1">
                {order.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between text-sm"
                  >
                    <span className="text-brand-white/80">
                      {item.name} x{item.quantity}
                    </span>
                    <span className="text-brand-white/60">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Totals */}
            <div className="mb-4 flex flex-col items-end gap-1 border-t border-white/5 pt-3 text-sm">
              <div className="text-brand-white/50">
                Subtotal: ${order.subtotal.toFixed(2)}
              </div>
              <div className="text-brand-white/50">
                Tax: ${order.tax.toFixed(2)}
              </div>
              <div className="text-base font-semibold text-brand-gold">
                {t.admin.total}: ${order.total.toFixed(2)}
              </div>
            </div>

            {/* Status change buttons */}
            <div className="mb-3">
              <p className="mb-2 text-xs uppercase tracking-wider text-brand-white/40">
                {t.admin.changeStatus}
              </p>
              <div className="flex flex-wrap gap-2">
                {allStatuses.map((s) => (
                  <button
                    key={s}
                    onClick={() => handleStatusChange(order.id, s)}
                    className={`rounded px-2.5 py-1 text-xs font-semibold text-white transition ${
                      order.status === s
                        ? "ring-2 ring-white/40 " + statusBtnColors[s]
                        : statusBtnColors[s] + " opacity-50 hover:opacity-100"
                    }`}
                  >
                    {t.admin[s]}
                  </button>
                ))}
              </div>
            </div>

            {/* Delete */}
            <div className="flex justify-end">
              <button
                onClick={() => handleDelete(order.id)}
                className="flex items-center gap-1.5 rounded-lg border border-red-500/30 px-3 py-1.5 text-xs text-red-400 transition hover:bg-red-500/10"
              >
                <Trash2 className="h-3.5 w-3.5" />
                {t.admin.deleteOrder}
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ─── Main App ─── */
export default function App() {
  const { t } = useTranslation();
  const [isAuth, setIsAuth] = useState(
    () => sessionStorage.getItem(AUTH_KEY) === "true"
  );
  const [activeTab, setActiveTab] = useState<Tab>("menu");

  if (!isAuth) {
    return <LoginScreen onLogin={() => setIsAuth(true)} />;
  }

  return (
    <div className="min-h-screen bg-brand-black">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-brand-black/80 backdrop-blur-md">
        <div className="container flex items-center justify-between py-4">
          <h1 className="text-2xl font-bold text-brand-gold md:text-3xl">
            SUSHI MON Admin
          </h1>
          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <button
              onClick={() => {
                sessionStorage.removeItem(AUTH_KEY);
                setIsAuth(false);
              }}
              className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-sm text-brand-white/60 transition hover:border-red-400/50 hover:text-red-400"
            >
              <LogOut className="h-4 w-4" />
              {t.admin.logout}
            </button>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div className="container pt-6">
        <div className="mb-8 flex gap-1 rounded-lg border border-white/10 bg-white/5 p-1">
          <button
            onClick={() => setActiveTab("menu")}
            className={`flex-1 rounded-md px-4 py-2.5 text-sm font-semibold transition ${
              activeTab === "menu"
                ? "bg-brand-gold text-brand-black"
                : "text-brand-white/60 hover:text-brand-white"
            }`}
          >
            {t.admin.menuManagement}
          </button>
          <button
            onClick={() => setActiveTab("orders")}
            className={`flex-1 rounded-md px-4 py-2.5 text-sm font-semibold transition ${
              activeTab === "orders"
                ? "bg-brand-gold text-brand-black"
                : "text-brand-white/60 hover:text-brand-white"
            }`}
          >
            {t.admin.orderManagement}
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="container pb-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === "menu" ? <MenuManagement /> : <OrderManagement />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
