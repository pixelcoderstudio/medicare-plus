import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

export type Toast = { id: number; title: string; message: string; type: "success" | "info" | "warning" };
export type AppointmentRecord = {
  id: string;
  ref: string;
  doctorId: string;
  departmentSlug: string;
  date: string;
  time: string;
  visitType: string;
  name: string;
  email: string;
  createdAt: string;
};

type AppContextType = {
  dark: boolean;
  toggleTheme: () => void;
  toasts: Toast[];
  pushToast: (title: string, message: string, type?: Toast["type"]) => void;
  dismissToast: (id: number) => void;
  booking: Record<string, unknown>;
  setBooking: (patch: Record<string, unknown>) => void;
  resetDemo: () => void;
  // favorites
  favorites: string[];
  toggleFavorite: (doctorId: string) => void;
  isFavorite: (doctorId: string) => boolean;
  // appointments history
  appointments: AppointmentRecord[];
  addAppointment: (rec: AppointmentRecord) => void;
  cancelAppointment: (id: string) => void;
  // compare
  compareIds: string[];
  toggleCompare: (id: string) => void;
  clearCompare: () => void;
  // ui
  commandOpen: boolean;
  setCommandOpen: (v: boolean) => void;
};

const AppContext = createContext<AppContextType | null>(null);

function usePersisted<T>(key: string, initial: T): [T, React.Dispatch<React.SetStateAction<T>>] {
  const [v, setV] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : initial;
    } catch { return initial; }
  });
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(v)); } catch { } }, [key, v]);
  return [v, setV];
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [dark, setDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem("mcp-theme");
      if (saved) return saved === "dark";
      return window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;
    } catch { return false; }
  });
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [booking, setBookingState] = usePersisted<Record<string, unknown>>("mcp-booking", {});
  const [favorites, setFavorites] = usePersisted<string[]>("mcp-favorites", []);
  const [appointments, setAppointments] = usePersisted<AppointmentRecord[]>("mcp-appointments", []);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    try { localStorage.setItem("mcp-theme", dark ? "dark" : "light"); } catch { }
  }, [dark]);

  const pushToast = useCallback((title: string, message: string, type: Toast["type"] = "success") => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, title, message, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 5000);
  }, []);
  const dismissToast = useCallback((id: number) => setToasts((t) => t.filter((x) => x.id !== id)), []);
  const setBooking = useCallback((patch: Record<string, unknown>) => setBookingState((b) => ({ ...b, ...patch })), [setBookingState]);
  const resetDemo = useCallback(() => {
    setBookingState({}); setFavorites([]); setAppointments([]);
    try { localStorage.removeItem("mcp-booking"); localStorage.removeItem("mcp-favorites"); localStorage.removeItem("mcp-appointments"); } catch { }
    pushToast("Demo data reset", "Favorites, appointments and preferences cleared.", "info");
  }, [pushToast, setBookingState, setFavorites, setAppointments]);

  const toggleFavorite = useCallback((id: string) => {
    setFavorites((prev) => {
      const exists = prev.includes(id);
      if (exists) { pushToast("Removed from favorites", "Doctor removed from your shortlist.", "info"); return prev.filter((x) => x !== id); }
      pushToast("Added to favorites", "Doctor saved — view in your favorites.", "success"); return [...prev, id];
    });
  }, [pushToast, setFavorites]);
  const isFavorite = useCallback((id: string) => favorites.includes(id), [favorites]);

  const addAppointment = useCallback((rec: AppointmentRecord) => setAppointments((a) => [rec, ...a]), [setAppointments]);
  const cancelAppointment = useCallback((id: string) => {
    setAppointments((a) => a.filter((x) => x.id !== id));
    pushToast("Appointment cancelled", "Demo appointment removed.", "info");
  }, [pushToast, setAppointments]);

  const toggleCompare = useCallback((id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 3) { pushToast("Compare limit", "You can compare up to 3 doctors. Remove one first.", "info"); return prev; }
      return [...prev, id];
    });
  }, [pushToast]);
  const clearCompare = useCallback(() => setCompareIds([]), []);

  // global cmd+k
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setCommandOpen((o) => !o); } if (e.key === "Escape") setCommandOpen(false); };
    window.addEventListener("keydown", onKey); return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <AppContext.Provider value={{ dark, toggleTheme: () => setDark((d) => !d), toasts, pushToast, dismissToast, booking, setBooking, resetDemo, favorites, toggleFavorite, isFavorite, appointments, addAppointment, cancelAppointment, compareIds, toggleCompare, clearCompare, commandOpen, setCommandOpen }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
