"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  type CameraQty,
  type Product,
  defaultVariant,
  extras,
  initialCameraQty,
  initialExtraQty,
  plan,
  products,
  shipping,
  steps,
} from "./data";

const STORAGE_KEY = "wyze-system-v1";

type OpenSteps = Record<string, boolean>;

type PersistedState = {
  cameraQty: CameraQty;
  selectedVariant: Record<string, string>;
  extraQty: Record<string, number>;
  planSelected: boolean;
  openSteps: OpenSteps;
};

export type ReviewLine = {
  key: string;
  productId: string;
  variant: string;
  name: string;
  sublabel?: string;
  icon: string;
  quantity: number;
  unitPrice: number;
  unitOriginal?: number;
};

type SystemContextValue = {
  // state
  cameraQty: CameraQty;
  selectedVariant: Record<string, string>;
  extraQty: Record<string, number>;
  planSelected: boolean;
  openSteps: OpenSteps;
  // camera actions
  getVariantQty: (productId: string, variant: string) => number;
  getProductTotal: (productId: string) => number;
  setVariantQty: (productId: string, variant: string, qty: number) => void;
  selectVariant: (productId: string, variant: string) => void;
  // extra / plan actions
  setExtraQty: (id: string, qty: number) => void;
  togglePlan: () => void;
  // accordion
  toggleStep: (id: string) => void;
  openStep: (id: string) => void;
  // derived
  cameraLines: ReviewLine[];
  sensorItems: typeof extras;
  accessoryItems: typeof extras;
  selectedCounts: Record<string, number>;
  totals: { subtotal: number; total: number; savings: number; monthly: number };
  // persistence
  saveSystem: () => void;
  justSaved: boolean;
};

const SystemContext = createContext<SystemContextValue | null>(null);

const seedVariants = () =>
  Object.fromEntries(products.map((p) => [p.id, defaultVariant(p)]));

const readPersistedState = (): Partial<PersistedState> | null => {
  if (typeof window === "undefined") return null;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as Partial<PersistedState>;
  } catch {
    return null;
  }
};

export function SystemProvider({ children }: { children: ReactNode }) {
  // const [cameraQty, setCameraQty] = useState<CameraQty>(() => {
  //   const saved = readPersistedState()
  //   return saved?.cameraQty ?? initialCameraQty
  // })
  const [justSaved, setJustSaved] = useState(false);
  const [cameraQty, setCameraQty] = useState(initialCameraQty);
  // const [selectedVariant, setSelectedVariant] = useState<Record<string, string>>(
  //   () => {
  //     const saved = readPersistedState()
  //     const defaults = seedVariants()
  //     if (!saved?.selectedVariant) return defaults

  //     return Object.fromEntries(
  //       products.map((product) => [
  //         product.id,
  //         saved.selectedVariant?.[product.id] ?? defaults[product.id] ?? defaultVariant(product),
  //       ]),
  //     )
  //   },
  // )
  const [selectedVariant, setSelectedVariant] = useState(seedVariants());
  // const [extraQty, setExtraQtyState] = useState<Record<string, number>>(() => {
  //   const saved = readPersistedState();
  //   return { ...initialExtraQty, ...(saved?.extraQty ?? {}) };
  // });
  const [extraQty, setExtraQtyState] = useState(initialExtraQty);
  const [planSelected, setPlanSelected] = useState(true);
  // const [planSelected, setPlanSelected] = useState(() => {
  //   const saved = readPersistedState();
  //   return typeof saved?.planSelected === "boolean" ? saved.planSelected : true;
  // });
  // const [openSteps, setOpenSteps] = useState<OpenSteps>(() => {
  //   const saved = readPersistedState();
  //   return { cameras: true, ...(saved?.openSteps ?? {}) };
  // });
  const [openSteps, setOpenSteps] = useState({
    cameras: true,
  });
  // const [justSaved, setJustSaved] = useState(false);

  useEffect(() => {
    const saved = readPersistedState();

    if (!saved) return;

    if (saved.cameraQty) {
      setCameraQty(saved.cameraQty);
    }

    if (saved.selectedVariant) {
      const defaults = seedVariants();

      setSelectedVariant({
        ...defaults,
        ...saved.selectedVariant,
      });
    }

    if (saved.extraQty) {
      setExtraQtyState({
        ...initialExtraQty,
        ...saved.extraQty,
      });
    }

    if (typeof saved.planSelected === "boolean") {
      setPlanSelected(saved.planSelected);
    }

    if (saved.openSteps) {
      setOpenSteps({
        ...saved.openSteps,
        cameras: true,
      });
    }
  }, []);
  /* ---- camera actions ---- */

  const getVariantQty = useCallback(
    (productId: string, variant: string) =>
      cameraQty[productId]?.[variant] ?? 0,
    [cameraQty],
  );

  const getProductTotal = useCallback(
    (productId: string) =>
      Object.values(cameraQty[productId] ?? {}).reduce((a, b) => a + b, 0),
    [cameraQty],
  );

  const setVariantQty = useCallback(
    (productId: string, variant: string, qty: number) =>
      setCameraQty((prev) => ({
        ...prev,
        [productId]: { ...prev[productId], [variant]: Math.max(0, qty) },
      })),
    [],
  );

  const selectVariant = useCallback(
    (productId: string, variant: string) =>
      setSelectedVariant((prev) => ({ ...prev, [productId]: variant })),
    [],
  );

  /* ---- extra / plan actions ---- */

  const setExtraQty = useCallback(
    (id: string, qty: number) =>
      setExtraQtyState((prev) => ({ ...prev, [id]: Math.max(0, qty) })),
    [],
  );

  const togglePlan = useCallback(() => setPlanSelected((p) => !p), []);

  /* ---- accordion ---- */

  const toggleStep = useCallback(
    (id: string) => setOpenSteps((prev) => ({ ...prev, [id]: !prev[id] })),
    [],
  );
  const openStep = useCallback(
    (id: string) => setOpenSteps((prev) => ({ ...prev, [id]: true })),
    [],
  );

  /* ---- derived: review line items per variant ---- */

  const cameraLines = useMemo<ReviewLine[]>(() => {
    const lines: ReviewLine[] = [];
    for (const product of products) {
      const variants = cameraQty[product.id] ?? {};
      const activeVariants = Object.keys(variants).filter(
        (v) => variants[v] > 0,
      );
      const showColor = product.colors.length > 0 && activeVariants.length > 1;
      for (const variant of activeVariants) {
        lines.push({
          key: `${product.id}:${variant}`,
          productId: product.id,
          variant,
          name: product.name,
          sublabel: showColor ? variant : undefined,
          icon: product.icon,
          quantity: variants[variant],
          unitPrice: product.price,
          unitOriginal: product.originalPrice,
        });
      }
    }
    return lines;
  }, [cameraQty]);

  const sensorItems = useMemo(
    () => extras.filter((e) => e.group === "sensors"),
    [],
  );
  const accessoryItems = useMemo(
    () => extras.filter((e) => e.group === "accessories"),
    [],
  );

  /* ---- derived: "N selected" per step ---- */

  const selectedCounts = useMemo<Record<string, number>>(() => {
    const cameras = products.filter((p) =>
      Object.values(cameraQty[p.id] ?? {}).some((q) => q > 0),
    ).length;
    const sensors = sensorItems.filter((s) => (extraQty[s.id] ?? 0) > 0).length;
    const accessories = accessoryItems.filter(
      (a) => (extraQty[a.id] ?? 0) > 0,
    ).length;
    return {
      cameras,
      plan: planSelected ? 1 : 0,
      sensors,
      protection: accessories,
    };
  }, [cameraQty, extraQty, planSelected, sensorItems, accessoryItems]);

  /* ---- derived: totals ---- */

  const totals = useMemo(() => {
    let subtotal = 0;
    let total = 0;
    for (const line of cameraLines) {
      subtotal += (line.unitOriginal ?? line.unitPrice) * line.quantity;
      total += line.unitPrice * line.quantity;
    }
    for (const item of extras) {
      const qty = extraQty[item.id] ?? 0;
      subtotal += (item.originalPrice ?? item.price) * qty;
      total += (item.free ? 0 : item.price) * qty;
    }
    // Free shipping counts toward savings.
    subtotal += shipping.originalPrice;
    const savings = Math.max(0, subtotal - total);
    const monthly = total / 12;
    return { subtotal, total, savings, monthly };
  }, [cameraLines, extraQty]);

  /* ---- persistence ---- */

  const saveSystem = useCallback(() => {
    const payload: PersistedState = {
      cameraQty,
      selectedVariant,
      extraQty,
      planSelected,
      openSteps,
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      setJustSaved(true);
      window.setTimeout(() => setJustSaved(false), 2000);
    } catch {
      /* storage unavailable */
    }
  }, [cameraQty, selectedVariant, extraQty, planSelected, openSteps]);

  const value: SystemContextValue = {
    cameraQty,
    selectedVariant,
    extraQty,
    planSelected,
    openSteps,
    getVariantQty,
    getProductTotal,
    setVariantQty,
    selectVariant,
    setExtraQty,
    togglePlan,
    toggleStep,
    openStep,
    cameraLines,
    sensorItems,
    accessoryItems,
    selectedCounts,
    totals,
    saveSystem,
    justSaved,
  };

  return (
    <SystemContext.Provider value={value}>{children}</SystemContext.Provider>
  );
}

export function useSystem() {
  const ctx = useContext(SystemContext);
  if (!ctx) throw new Error("useSystem must be used within a SystemProvider");
  return ctx;
}

export { plan, shipping, steps, products };
export type { Product };
