import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

import { addLine, bagCount, bagSubtotal, setLineQuantity, type BagLine } from "@/lib/bag";
import { getProduct } from "@/lib/catalog";

type DrawerTab = "bag" | "saved";

type Store = {
  lines: BagLine[];
  count: number;
  subtotal: number;
  saved: string[];
  drawer: DrawerTab | null;
  quickViewId: string | null;
  inquiry: { open: boolean; subject: string | null };
  searchOpen: boolean;
  add: (productId: string, color: string, quantity?: number) => void;
  setQuantity: (productId: string, color: string, quantity: number) => void;
  toggleSaved: (productId: string) => void;
  setDrawer: (tab: DrawerTab | null) => void;
  setQuickViewId: (id: string | null) => void;
  openInquiry: (subject?: string) => void;
  closeInquiry: () => void;
  setSearchOpen: (open: boolean) => void;
};

const StoreContext = createContext<Store | null>(null);

const priceOf = (id: string) => getProduct(id)?.price ?? 0;

export function StoreProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<BagLine[]>([]);
  const [saved, setSaved] = useState<string[]>([]);
  const [drawer, setDrawer] = useState<DrawerTab | null>(null);
  const [quickViewId, setQuickViewId] = useState<string | null>(null);
  const [inquiry, setInquiry] = useState<Store["inquiry"]>({ open: false, subject: null });
  const [searchOpen, setSearchOpen] = useState(false);

  const add = useCallback((productId: string, color: string, quantity = 1) => {
    setLines((prev) => addLine(prev, productId, color, quantity));
  }, []);
  const setQuantity = useCallback((productId: string, color: string, quantity: number) => {
    setLines((prev) => setLineQuantity(prev, productId, color, quantity));
  }, []);
  const toggleSaved = useCallback((productId: string) => {
    setSaved((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId],
    );
  }, []);
  const openInquiry = useCallback((subject?: string) => {
    setInquiry({ open: true, subject: subject ?? null });
  }, []);
  const closeInquiry = useCallback(() => {
    setInquiry((prev) => ({ ...prev, open: false }));
  }, []);

  const value = useMemo<Store>(
    () => ({
      lines,
      count: bagCount(lines),
      subtotal: bagSubtotal(lines, priceOf),
      saved,
      drawer,
      quickViewId,
      inquiry,
      searchOpen,
      add,
      setQuantity,
      toggleSaved,
      setDrawer,
      setQuickViewId,
      openInquiry,
      closeInquiry,
      setSearchOpen,
    }),
    [lines, saved, drawer, quickViewId, inquiry, searchOpen, add, setQuantity, toggleSaved, openInquiry, closeInquiry],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): Store {
  const store = useContext(StoreContext);
  if (!store) throw new Error("useStore must be used inside StoreProvider");
  return store;
}
