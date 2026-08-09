import {
  useState,
  useMemo,
  useCallback,
  useEffect,
  type ComponentType,
  type SVGProps,
} from "react";
import {
  Coffee,
  Leaf,
  CupSoda,
  Egg,
  Sandwich,
  Cookie,
  Search,
  MapPin,
  Clock,
  Flame,
  Star,
  X,
  Phone,
  Plus,
  Minus,
  ShoppingBag,
  CheckCircle2,
  ArrowUp,
  Trash2,
  Send,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { client, menuQuery, type MenuItemData } from "./sanity";

type IconType = ComponentType<SVGProps<SVGSVGElement>>;
type Lang = "en" | "am";

type TagKey = "signature" | "spicy" | "veg";

const CATEGORY_ICONS: Record<string, IconType> = {
  coffee: Coffee,
  machiato: Coffee,
  tea: Leaf,
  cold: CupSoda,
  breakfast: Egg,
  fastfood: Sandwich,
  pastry: Cookie,
};

interface Category {
  id: string;
  label: string;
  labelAm: string;
  order: number;
  icon: IconType;
}

const TAG_META: Record<TagKey, { label: string; labelAm: string; icon: IconType; className: string }> = {
  signature: { label: "Signature", labelAm: "ተመራጭ", icon: Star, className: "bg-[#FEF3C7]/70 text-[#B45309] border-[#F59E0B]/30" },
  spicy: { label: "Spicy", labelAm: "ቅመማማ", icon: Flame, className: "bg-[#FEE2E2]/60 text-[#B91C1C] border-[#EF4444]/25" },
  veg: { label: "Vegetarian", labelAm: "አትክልት", icon: Leaf, className: "bg-[#ECFDF5]/60 text-[#047857] border-[#10B981]/25" },
};

type Copy = {
  tagline: string;
  searchPlaceholder: string;
  all: string;
  items: string;
  pricesNote: string;
  add: string;
  viewOrder: string;
  cartTitle: string;
  total: string;
  payNote: string;
  placeOrder: string;
  shareNote: string;
  shareTelegram: string;
  shareWhatsApp: string;
  orderPlacedTitle: string;
  orderPlacedBody: string;
  done: string;
  emptyCart: string;
  browse: string;
  noResults: string;
  noResultsHint: string;
  showAll: string;
  hours: string;
  findUs: string;
  footerBlurb: string;
  monday: string;
  sunday: string;
  resultsFor: (n: number, q: string) => string;
  openCart: (n: number) => string;
  specials: string;
  specialsTitle: string;
  specialsNote: string;
  emptyMenuTitle: string;
  emptyMenuHint: string;
  openStudio: string;
  loadError: string;
  retry: string;
  manageMenu: string;
  loading: string;
};

const COPY: Record<Lang, Copy> = {
  en: {
    tagline: "Coffee, Kitchen & Community",
    searchPlaceholder: "Search the menu — buna, ful, pizza…",
    all: "All",
    items: "items",
    pricesNote: "Prices in ETB",
    add: "Add",
    viewOrder: "View order",
    cartTitle: "Your order",
    total: "Total",
    payNote: "Pay on collection · Cash or Telebirr",
    placeOrder: "Place order",
    shareNote: "Or send it to us",
    shareTelegram: "Share order on Telegram",
    shareWhatsApp: "Share order on WhatsApp",
    orderPlacedTitle: "Order placed!",
    orderPlacedBody: "We'll have it ready for you. Pay by cash or Telebirr when you collect.",
    done: "Done",
    emptyCart: "Your cart is empty.",
    browse: "Browse the menu",
    noResults: "Nothing matches that.",
    noResultsHint: "Try a different word, or one of our most-loved:",
    showAll: "Show everything",
    hours: "Hours",
    findUs: "Find us",
    footerBlurb: "Coffee, kitchen, and community, brewed daily in Addis Ababa.",
    monday: "Mon – Sat: 6:30am – 9:00pm",
    sunday: "Sunday: 7:00am – 8:00pm",
    resultsFor: (n, q) => `${n} result${n === 1 ? "" : "s"} for “${q}”`,
    openCart: (n) => `Open your order${n > 0 ? `, ${n} items` : ""}`,
    specials: "Specials",
    specialsTitle: "Today's Specials",
    specialsNote: "While it lasts · ask our team",
    emptyMenuTitle: "The menu is empty.",
    emptyMenuHint: "Add your first items in the Studio.",
    openStudio: "Open Studio",
    loadError: "Could not load the menu.",
    retry: "Try again",
    manageMenu: "Manage menu",
    loading: "Loading menu…",
  },
  am: {
    tagline: "ቡና፣ ኩሽና እና ማህበረሰብ",
    searchPlaceholder: "ምናሌውን ይፈልጉ — ቡና፣ ፉል፣ ፒዛ…",
    all: "ሁሉም",
    items: "ዓይነቶች",
    pricesNote: "ዋጋ በ ETB",
    add: "ጨምር",
    viewOrder: "ትዕዛዝ ይመልከቱ",
    cartTitle: "የእርስዎ ትዕዛዝ",
    total: "ጠቅላላ",
    payNote: "ሲወስዱ ይክፈሉ · በጥሬ ገንዘብ ወይም በቴሌብር",
    placeOrder: "ትዕዛዝ ይስጡ",
    shareNote: "ወይም ይላኩልን",
    shareTelegram: "በቴሌግራም ያጋሩ",
    shareWhatsApp: "በዋትስአፕ ያጋሩ",
    orderPlacedTitle: "ትዕዛዝ ተቀብለናል!",
    orderPlacedBody: "ለእርስዎ ዝግጁ እናደርጋለን። ሲወስዱ በጥሬ ገንዘብ ወይም በቴሌብር ይክፈሉ።",
    done: "እሺ",
    emptyCart: "ቅርጫትዎ ባዶ ነው።",
    browse: "ምናሌውን ይመልከቱ",
    noResults: "ምንም አልተገኘም።",
    noResultsHint: "ሌላ ቃል ይሞክሩ፣ ወይም ከተወዳጆቹ፡",
    showAll: "ሁሉንም አሳይ",
    hours: "ሰዓታት",
    findUs: "አድራሻችን",
    footerBlurb: "ቡና፣ ኩሽና እና ማህበረሰብ፣ በአዲስ አበባ በየቀኑ የሚዘጋጁ።",
    monday: "ሰኞ – ቅዳሜ: 6:30 ጥዋት – 9:00 ምሽት",
    sunday: "እሁድ: 7:00 ጥዋት – 8:00 ምሽት",
    resultsFor: (n, q) => (n === 1 ? `1 ውጤት ለ “${q}”` : `${n} ውጤቶች ለ “${q}”`),
    openCart: (n) => `ትዕዛዝዎን ይክፈቱ${n > 0 ? ` (${n} ዓይነቶች)` : ""}`,
    specials: "ልዩ",
    specialsTitle: "የዛሬ ልዩዎች",
    specialsNote: "እስኪያለቅ ድረስ · ቡድናችንን ይጠይቁ",
    emptyMenuTitle: "ምናሌው ባዶ ነው።",
    emptyMenuHint: "የመጀመሪያ ዕቃዎችዎን በስቱዲዮ ውስጥ ያክሉ።",
    openStudio: "ስቱዲዮን ይክፈቱ",
    loadError: "ምናሌውን ማምጣት አልተቻለም።",
    retry: "እንደገና ይሞክሩ",
    manageMenu: "ምናሌ ያስተዳድሩ",
    loading: "ምናሌ በመጫን ላይ…",
  },
};

type ActiveFilter = "all" | string;

type Cart = Record<string, number>;

const itemName = (item: MenuItemData, lang: Lang) =>
  lang === "am" ? (item.local || item.name) : item.name;

export default function YohanasHiveMenu() {
  const [lang, setLang] = useState<Lang>("en");
  const [active, setActive] = useState<ActiveFilter>("all");
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState<Cart>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [specialsOpen, setSpecialsOpen] = useState(false);
  const [data, setData] = useState<MenuItemData[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const t = COPY[lang];

  const load = useCallback(async () => {
    setError(null);
    setData(null);
    try {
      const result = await client.fetch<MenuItemData[]>(menuQuery);
      setData(result);
    } catch {
      setError(t.loadError);
      setData([]);
    }
  }, [t]);

  useEffect(() => {
    void load();
  }, [load]);

  useEffect(() => {
    if (!specialsOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSpecialsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [specialsOpen]);

  useEffect(() => {
    const markerBase = () => (window.innerWidth >= 640 ? 84 : 150);
    const onScroll = () => {
      setShowTop(window.scrollY > 640);
      const marker = window.scrollY + markerBase();
      let current: ActiveFilter = "all";
      for (const cat of categories) {
        const el = document.getElementById(cat.id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= marker) current = cat.id;
        else break;
      }
      setActive(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  });

  const categories = useMemo(() => {
    if (!data) return [];
    const map = new Map<string, Category>();
    for (const item of data) {
      const c = item.category;
      if (!map.has(c.id)) {
        map.set(c.id, {
          id: c.id,
          label: c.title,
          labelAm: c.titleAm || c.title,
          order: c.order,
          icon: CATEGORY_ICONS[c.id] ?? Coffee,
        });
      }
    }
    return Array.from(map.values()).sort((a, b) => a.order - b.order);
  }, [data]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (data ?? []).filter((item) => {
      const haystack = `${item.name} ${item.local ?? ""} ${item.desc}`.toLowerCase();
      return q === "" || haystack.includes(q);
    });
  }, [query, data]);

  const grouped = useMemo(() => {
    const map: Record<string, MenuItemData[]> = {};
    for (const cat of categories) map[cat.id] = [];
    for (const item of filtered) map[item.category.id]?.push(item);
    return map;
  }, [filtered, categories]);

  const visibleCategories = categories.filter((c) => (grouped[c.id]?.length ?? 0) > 0);

  const cartRows = useMemo(
    () =>
      (data ?? [])
        .filter((i) => (cart[i._id] ?? 0) > 0)
        .map((item) => ({ item, qty: cart[item._id] ?? 0 })),
    [cart, data]
  );

  const cartCount = useMemo(
    () => Object.values(cart).reduce((sum, n) => sum + n, 0),
    [cart]
  );

  const cartBarVisible = cartCount > 0 && !cartOpen;

  const cartTotal = useMemo(
    () => (data ?? []).reduce((sum, item) => sum + (cart[item._id] ?? 0) * item.price, 0),
    [cart, data]
  );

  const specials = useMemo(() => (data ?? []).filter((i) => i.special), [data]);

  const popular = useMemo(
    () => (specials.length > 0 ? specials : (data ?? []).slice(0, 4)),
    [specials, data]
  );

  const add = (id: string) => setCart((c) => ({ ...c, [id]: (c[id] ?? 0) + 1 }));
  const dec = (id: string) =>
    setCart((c) => {
      const next = { ...c };
      const qty = (next[id] ?? 0) - 1;
      if (qty <= 0) delete next[id];
      else next[id] = qty;
      return next;
    });
  const remove = (id: string) =>
    setCart((c) => {
      const next = { ...c };
      delete next[id];
      return next;
    });

  const closeCart = () => {
    if (orderPlaced) {
      setCart({});
      setOrderPlaced(false);
    }
    setCartOpen(false);
  };

  const goTo = (id: ActiveFilter) => {
    setActive(id);
    if (id === "all") {
      window.scrollTo({ top: 0 });
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const buildOrderText = () =>
    [
      `Yohana's Hive — ${lang === "am" ? "ትዕዛዝ" : "Order"}`,
      ...cartRows.map(({ item, qty }) => `• ${itemName(item, lang)} ×${qty} — Br ${item.price * qty}`),
      `${lang === "am" ? "ጠቅላላ" : "Total"}: Br ${cartTotal}`,
    ].join("\n");

  const shareTelegram = () => {
    window.open(
      `https://t.me/share/url?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(buildOrderText())}`,
      "_blank",
      "noopener"
    );
  };

  const shareWhatsApp = () => {
    window.open(
      `https://wa.me/251924538705?text=${encodeURIComponent(buildOrderText())}`,
      "_blank",
      "noopener"
    );
  };

  return (
    <div className="min-h-screen w-full bg-[#FAF7F2] text-[#1C1917]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400..700&family=Fraunces:ital,opsz,wght@1,9..144,500&family=Work+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');
        html { scroll-behavior: smooth; }
        .font-display { font-family: 'Fraunces', serif; }
        .font-display-italic { font-family: 'Fraunces', serif; font-style: italic; }
        .font-body { font-family: 'Work Sans', sans-serif; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }
        button:focus-visible { outline: 2px solid #D97706; outline-offset: 2px; }
        @keyframes riseIn { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }
        .rise-in { animation: riseIn 0.6s ease-out both; }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        .fade-in { animation: fadeIn 0.25s ease-out both; }
        @keyframes sheetUp { from { transform: translateY(100%); } to { transform: translateY(0); } }
        .sheet-up { animation: sheetUp 0.3s ease-out both; }
        @media (prefers-reduced-motion: reduce) {
          html { scroll-behavior: auto; }
          .rise-in, .fade-in, .sheet-up { animation: none; }
        }
      `}</style>

      {/* Header */}
      <header className="sticky top-0 z-30 h-16 bg-[#FAF7F2]/85 backdrop-blur border-b border-[#E7E5E4]">
        <div className="h-full max-w-5xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <svg width="32" height="32" viewBox="0 0 34 34" className="shrink-0">
              <polygon points="17,1.5 30,9 30,25 17,32.5 4,25 4,9" fill="#1C1917" />
              <polygon points="17,6.5 25.5,11.5 25.5,22.5 17,27.5 8.5,22.5 8.5,11.5" fill="#F59E0B" />
              <text x="17" y="21.5" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="13" fontWeight="600" fill="#1C1917">Y</text>
            </svg>
            <div className="leading-tight min-w-0">
              <div className="font-display font-semibold text-[17px] sm:text-[19px] tracking-tight truncate">Yohana's Hive</div>
              <div className="hidden sm:block font-body text-[11px] uppercase tracking-[0.14em] text-[#A8A29E] truncate">{t.tagline}</div>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <div className="flex items-center gap-0.5 p-0.5 rounded-full bg-white border border-[#E7E5E4]">
              {(["en", "am"] as const).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  aria-pressed={lang === l}
                  className={`h-7 px-2.5 rounded-full font-mono text-[11px] font-medium transition ${
                    lang === l ? "bg-[#1C1917] text-white" : "text-[#A8A29E] hover:text-[#1C1917]"
                  }`}
                >
                  {l === "en" ? "EN" : "አማ"}
                </button>
              ))}
            </div>
            <button
              onClick={() => setCartOpen(true)}
              aria-label={t.openCart(cartCount)}
              className="relative grid place-items-center w-10 h-10 rounded-full bg-white border border-[#E7E5E4] text-[#1C1917] hover:border-[#F59E0B] transition active:scale-95"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#F59E0B] text-[#1C1917] text-[11px] font-mono font-semibold grid place-items-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile sticky category tabs */}
      <nav className="sm:hidden sticky top-16 z-20 bg-[#FAF7F2]/95 backdrop-blur border-b border-[#E7E5E4]">
        <div className="flex flex-wrap gap-1.5 px-5 py-2.5">
          <PillButton
            compact
            label={lang === "am" ? "ሁሉም" : t.all}
            isActive={active === "all"}
            onClick={() => goTo("all")}
          />
          {categories.map((cat) => (
            <PillButton
              key={cat.id}
              compact
              label={lang === "am" ? cat.labelAm : cat.label}
              isActive={active === cat.id}
              onClick={() => goTo(cat.id)}
            />
          ))}
        </div>
      </nav>

      {/* Desktop category tabs */}
      <nav className="hidden sm:block border-b border-[#E7E5E4] bg-white/60">
        <div className="max-w-5xl mx-auto px-8 py-5">
          <div className="flex flex-wrap justify-center gap-2">
            <PillButton
              label={lang === "am" ? "ሁሉም" : t.all}
              isActive={active === "all"}
              onClick={() => goTo("all")}
            />
            {categories.map((cat) => (
              <PillButton
                key={cat.id}
                label={lang === "am" ? cat.labelAm : cat.label}
                isActive={active === cat.id}
                onClick={() => goTo(cat.id)}
              />
            ))}
          </div>
        </div>
      </nav>

      {/* Menu */}
      <main className="max-w-5xl mx-auto px-5 sm:px-8 py-8 sm:py-12 pb-32 sm:pb-16">
        <p aria-live="polite" className="sr-only">
          {filtered.length} items shown
        </p>

        {/* Search */}
        <div className="relative max-w-md mb-8 sm:mx-auto">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A8A29E]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="font-body w-full pl-11 pr-10 py-3.5 rounded-full bg-white border border-[#E7E5E4] text-sm placeholder:text-[#A8A29E] outline-none focus:border-[#F59E0B] focus:ring-4 focus:ring-[#F59E0B]/15 transition shadow-[0_1px_2px_rgba(28,25,23,0.04)]"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#A8A29E] hover:text-[#1C1917] transition"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Tag legend */}
        <div className="flex items-center justify-between gap-3 mb-8">
          <div className="flex flex-wrap gap-1.5">
            {Object.entries(TAG_META).map(([key, meta]) => {
              const TagIcon = meta.icon;
              return (
                <span
                  key={key}
                  className={`inline-flex items-center gap-1 text-[11px] font-body font-medium px-2.5 py-1 rounded-full border ${meta.className}`}
                >
                  <TagIcon className="w-3 h-3" />
                  {lang === "am" ? meta.labelAm : meta.label}
                </span>
              );
            })}
          </div>
          <span className="font-mono text-[10px] text-[#A8A29E] whitespace-nowrap">{t.pricesNote}</span>
        </div>

        {query.trim() !== "" && (
          <p className="font-body text-[13px] text-[#78716C] mb-8">
            {t.resultsFor(filtered.length, query.trim())}
          </p>
        )}

        {error ? (
          <div className="text-center py-20">
            <p className="font-display text-2xl text-[#1C1917]">{error}</p>
            <button
              onClick={() => void load()}
              className="font-body mt-6 text-sm px-5 py-2.5 rounded-full bg-[#1C1917] text-white hover:bg-[#1C1917]/85 transition active:scale-95"
            >
              {t.retry}
            </button>
          </div>
        ) : data === null ? (
          <div className="py-24 flex flex-col items-center justify-center gap-4">
            <div className="w-9 h-9 rounded-full border-2 border-[#E7E5E4] border-t-[#B45309] animate-spin" />
            <p className="sr-only">{t.loading}</p>
          </div>
        ) : data.length === 0 ? (
          <div className="text-center py-20">
            <p className="font-display text-2xl text-[#1C1917]">{t.emptyMenuTitle}</p>
            <p className="font-body text-sm text-[#78716C] mt-2">{t.emptyMenuHint}</p>
            <a
              href="/studio"
              className="inline-block font-body mt-6 text-sm px-5 py-2.5 rounded-full bg-[#1C1917] text-white hover:bg-[#1C1917]/85 transition"
            >
              {t.openStudio}
            </a>
          </div>
        ) : visibleCategories.length === 0 ? (
          <div className="text-center py-20">
            <p className="font-display text-2xl text-[#1C1917]">{t.noResults}</p>
            <p className="font-body text-sm text-[#78716C] mt-2">{t.noResultsHint}</p>
            <div className="flex flex-wrap justify-center gap-2 mt-5">
              {popular.map((item) => (
                <button
                  key={item._id}
                  onClick={() => {
                    setQuery(item.name);
                    window.scrollTo({ top: 0 });
                  }}
                  className="font-body text-[13px] px-4 py-2 rounded-full bg-white border border-[#E7E5E4] text-[#1C1917] hover:border-[#F59E0B] transition active:scale-95"
                >
                  {itemName(item, lang)}
                </button>
              ))}
            </div>
            <button
              onClick={() => setQuery("")}
              className="font-body mt-7 text-sm px-5 py-2.5 rounded-full bg-[#1C1917] text-white hover:bg-[#1C1917]/85 transition active:scale-95"
            >
              {t.showAll}
            </button>
          </div>
        ) : (
          visibleCategories.map((cat, idx) => (
            <section
              key={cat.id}
              id={cat.id}
              className={`scroll-mt-36 sm:scroll-mt-20 ${idx > 0 ? "mt-14" : ""}`}
            >
              <div className="flex items-baseline gap-4 mb-6">
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1917]">
                  {lang === "am" ? cat.labelAm : cat.label}
                </h2>
                <div className="flex-1 h-px bg-[#E7E5E4]" />
                <span className="font-mono text-[11px] text-[#A8A29E]">
                  {grouped[cat.id].length} {t.items}
                </span>
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                {grouped[cat.id].map((item) => (
                  <MenuCard
                    key={item._id}
                    item={item}
                    lang={lang}
                    qty={cart[item._id] ?? 0}
                    onAdd={() => add(item._id)}
                    onDec={() => dec(item._id)}
                  />
                ))}
              </div>
            </section>
          ))
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-[#E7E5E4] bg-[#F4EFE5]">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-12 grid sm:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <svg width="26" height="26" viewBox="0 0 34 34" className="shrink-0">
                <polygon points="17,1.5 30,9 30,25 17,32.5 4,25 4,9" fill="#1C1917" />
                <polygon points="17,6.5 25.5,11.5 25.5,22.5 17,27.5 8.5,22.5 8.5,11.5" fill="#F59E0B" />
              </svg>
              <span className="font-display font-semibold text-lg text-[#1C1917]">Yohana's Hive</span>
            </div>
            <p className="font-body text-sm text-[#78716C] leading-relaxed">{t.footerBlurb}</p>
            <a
              href="/studio"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#B45309] hover:text-[#1C1917] transition mt-4"
            >
              <Sparkles className="w-3.5 h-3.5" />
              {t.manageMenu}
            </a>
          </div>
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#B45309] mb-3">{t.hours}</div>
            <div className="flex items-start gap-2 text-sm text-[#57534E] font-body">
              <Clock className="w-4 h-4 mt-0.5 shrink-0 text-[#A8A29E]" />
              <div>
                <div>{t.monday}</div>
                <div>{t.sunday}</div>
              </div>
            </div>
          </div>
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#B45309] mb-3">{t.findUs}</div>
            <div className="flex items-start gap-2 text-sm text-[#57534E] font-body mb-2">
              <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[#A8A29E]" />
              <span>Bole Road, Addis Ababa</span>
            </div>
            <div className="flex items-start gap-2 text-sm text-[#57534E] font-body">
              <Phone className="w-4 h-4 mt-0.5 shrink-0 text-[#A8A29E]" />
              <span>+251 92 453 8705</span>
            </div>
          </div>
        </div>
        <div className="border-t border-[#E7E5E4] px-5 sm:px-8 py-4 text-center font-mono text-[11px] text-[#A8A29E]">
          Prices in Ethiopian Birr (ETB)
        </div>
      </footer>

      {/* Back to top */}
      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0 })}
          aria-label="Back to top"
          className="fixed bottom-24 right-4 z-30 w-11 h-11 rounded-full bg-[#1C1917] text-white shadow-lg grid place-items-center active:scale-95 transition"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      {/* Mobile floating cart bar */}
      {cartCount > 0 && !cartOpen && (
        <div
          className="fixed inset-x-0 bottom-0 z-40 sm:hidden px-3 pt-3 pointer-events-none"
          style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
        >
          <button
            onClick={() => setCartOpen(true)}
            className="pointer-events-auto w-full max-w-md mx-auto flex items-center justify-between gap-3 bg-[#1C1917] text-white rounded-full pl-4 pr-5 py-3 shadow-[0_8px_24px_-6px_rgba(28,25,23,0.35)] active:scale-[0.99] transition"
          >
            <span className="flex items-center gap-2.5 font-body text-sm font-medium">
              <span className="relative">
                <ShoppingBag className="w-5 h-5" />
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-[#F59E0B] text-[#1C1917] text-[10px] font-mono font-semibold grid place-items-center">
                  {cartCount}
                </span>
              </span>
              {t.viewOrder}
            </span>
            <span className="font-mono text-sm font-medium">Br {cartTotal}</span>
          </button>
        </div>
      )}

      {/* Cart sheet */}
      {cartOpen && (
        <div className="fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-[#1C1917]/50 fade-in"
            onClick={closeCart}
            aria-hidden="true"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label={t.cartTitle}
            className="absolute inset-x-0 bottom-0 mx-auto w-full max-w-md bg-[#FAF7F2] rounded-t-3xl shadow-2xl sheet-up max-h-[85vh] flex flex-col"
          >
            <div className="pt-2.5 pb-1">
              <div className="w-10 h-1 rounded-full bg-[#1C1917]/15 mx-auto" />
            </div>
            {orderPlaced ? (
              <div className="px-6 py-12 text-center">
                <CheckCircle2 className="w-12 h-12 text-[#047857] mx-auto" />
                <h3 className="font-display text-2xl font-semibold text-[#1C1917] mt-4">{t.orderPlacedTitle}</h3>
                <p className="font-body text-sm text-[#78716C] mt-2 leading-relaxed">{t.orderPlacedBody}</p>
                <button
                  onClick={closeCart}
                  className="font-body mt-6 text-sm px-5 py-2.5 rounded-full bg-[#1C1917] text-white hover:bg-[#1C1917]/85 transition active:scale-95"
                >
                  {t.done}
                </button>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#E7E5E4]">
                  <h3 className="font-display text-lg font-semibold text-[#1C1917]">
                    {t.cartTitle}{cartCount > 0 ? ` · ${cartCount}` : ""}
                  </h3>
                  <button
                    onClick={closeCart}
                    aria-label="Close order"
                    className="grid place-items-center w-9 h-9 rounded-full bg-white text-[#78716C] hover:text-[#1C1917] border border-[#E7E5E4] transition"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {cartRows.length === 0 ? (
                  <div className="px-6 py-14 text-center">
                    <ShoppingBag className="w-10 h-10 text-[#A8A29E] mx-auto" />
                    <p className="font-body text-sm text-[#78716C] mt-3">{t.emptyCart}</p>
                    <button
                      onClick={closeCart}
                      className="font-body mt-4 text-sm px-4 py-2 rounded-full bg-[#1C1917] text-white hover:bg-[#1C1917]/85 transition active:scale-95"
                    >
                      {t.browse}
                    </button>
                  </div>
                ) : (
                  <>
                    <ul className="flex-1 overflow-y-auto px-5">
                      {cartRows.map(({ item, qty }) => {
                        const CatIcon = CATEGORY_ICONS[item.category.id] ?? Coffee;
                        return (
                          <li
                            key={item._id}
                            className="flex items-center gap-3 py-3.5 border-b border-[#E7E5E4]/60"
                          >
                            <div className="shrink-0 w-11 h-11 rounded-xl bg-[#F4EFE5] grid place-items-center">
                              <CatIcon className="w-5 h-5 text-[#B45309]" strokeWidth={1.5} />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="font-body text-sm font-medium text-[#1C1917] truncate">
                                {itemName(item, lang)}
                              </p>
                              <p className="font-mono text-[11px] text-[#A8A29E]">
                                Br {item.price} × {qty}
                              </p>
                            </div>
                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                onClick={() => dec(item._id)}
                                aria-label={`Remove one ${item.name}`}
                                className="grid place-items-center w-8 h-8 rounded-full bg-white text-[#78716C] hover:text-[#1C1917] border border-[#E7E5E4] transition active:scale-95"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="w-6 text-center font-mono text-sm text-[#1C1917]">{qty}</span>
                              <button
                                onClick={() => add(item._id)}
                                aria-label={`Add one more ${item.name}`}
                                className="grid place-items-center w-8 h-8 rounded-full bg-white text-[#78716C] hover:text-[#1C1917] border border-[#E7E5E4] transition active:scale-95"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => remove(item._id)}
                                aria-label={`Remove ${item.name} from order`}
                                className="grid place-items-center w-8 h-8 rounded-full text-[#B91C1C]/60 hover:bg-[#FEE2E2]/60 transition active:scale-95 ml-1"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                    <div className="px-5 py-4 border-t border-[#E7E5E4] bg-white">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-body text-sm text-[#78716C]">{t.total}</span>
                        <span className="font-mono text-lg font-medium text-[#1C1917]">Br {cartTotal}</span>
                      </div>
                      <p className="font-body text-[11.5px] text-[#A8A29E] mb-3">{t.payNote}</p>
                      <button
                        onClick={() => setOrderPlaced(true)}
                        className="w-full font-body text-sm font-medium bg-[#1C1917] text-white rounded-full py-3.5 hover:bg-[#1C1917]/85 transition active:scale-[0.99]"
                      >
                        {t.placeOrder}
                      </button>
                      <div className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.16em] text-[#A8A29E]">
                        {t.shareNote}
                      </div>
                      <div className="mt-2 grid grid-cols-2 gap-2">
                        <button
                          onClick={shareTelegram}
                          aria-label={t.shareTelegram}
                          className="flex items-center justify-center gap-1.5 font-body text-[13px] font-medium py-2.5 rounded-full bg-white border border-[#E7E5E4] text-[#1C1917] hover:border-[#F59E0B] transition active:scale-95"
                        >
                          <Send className="w-4 h-4" />
                          Telegram
                        </button>
                        <button
                          onClick={shareWhatsApp}
                          aria-label={t.shareWhatsApp}
                          className="flex items-center justify-center gap-1.5 font-body text-[13px] font-medium py-2.5 rounded-full bg-white border border-[#E7E5E4] text-[#1C1917] hover:border-[#F59E0B] transition active:scale-95"
                        >
                          <MessageCircle className="w-4 h-4" />
                          WhatsApp
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </>
            )}
          </div>
        </div>
      )}

      {/* Today's specials */}
      {specials.length > 0 && specialsOpen && (
        <div
          className="fixed inset-0 z-30 fade-in"
          onClick={() => setSpecialsOpen(false)}
          aria-hidden="true"
        />
      )}
      {specials.length > 0 && (
        <button
          onClick={() => setSpecialsOpen((o) => !o)}
          aria-expanded={specialsOpen}
          aria-label={t.specialsTitle}
          className={`fixed left-4 sm:left-6 z-40 flex items-center gap-2 bg-[#F59E0B] text-[#1C1917] font-body text-[13px] font-semibold pl-3 pr-4 py-2.5 rounded-full shadow-[0_8px_24px_-8px_rgba(245,158,11,0.7)] hover:shadow-[0_10px_28px_-8px_rgba(245,158,11,0.9)] transition active:scale-95 ${
            cartBarVisible ? "bottom-24 sm:bottom-6" : "bottom-6"
          }`}
        >
          <Sparkles className="w-4 h-4" />
          {t.specials}
        </button>
      )}
      {specials.length > 0 && specialsOpen && (
        <div
          className={`fixed left-4 sm:left-6 z-40 w-[calc(100vw-2rem)] max-w-[22rem] ${
            cartBarVisible ? "bottom-40 sm:bottom-28" : "bottom-20 sm:bottom-28"
          }`}
        >
          <div className="bg-white border border-[#E7E5E4] rounded-2xl shadow-[0_24px_48px_-16px_rgba(28,25,23,0.3)] overflow-hidden rise-in">
            <div className="flex items-center justify-between px-4 py-3 bg-[#FEF3C7]/60 border-b border-[#FDE68A]/50">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#B45309]" />
                <h3 className="font-display font-semibold text-[15px] text-[#1C1917]">{t.specialsTitle}</h3>
              </div>
              <button
                onClick={() => setSpecialsOpen(false)}
                aria-label="Close specials"
                className="grid place-items-center w-8 h-8 rounded-full bg-white text-[#78716C] hover:text-[#1C1917] border border-[#E7E5E4] transition active:scale-95"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <ul className="max-h-[42vh] overflow-y-auto divide-y divide-[#E7E5E4]/70">
              {specials.map((item) => (
                <li key={item._id} className="flex items-center gap-3 px-4 py-3">
                  <MiniThumb item={item} />
                  <div className="min-w-0 flex-1">
                    <p className="font-display font-semibold text-[15px] text-[#1C1917] truncate">
                      {itemName(item, lang)}
                    </p>
                    <p className="font-mono text-[12px] font-medium text-[#B45309]">Br {item.price}</p>
                  </div>
                  <MiniStepper
                    item={item}
                    qty={cart[item._id] ?? 0}
                    onAdd={() => add(item._id)}
                    onDec={() => dec(item._id)}
                  />
                </li>
              ))}
            </ul>
            <div className="px-4 py-2.5 bg-[#FAF7F2] border-t border-[#E7E5E4] text-center font-mono text-[10px] uppercase tracking-[0.14em] text-[#A8A29E]">
              {t.specialsNote}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

interface PillButtonProps {
  label: string;
  isActive: boolean;
  onClick: () => void;
  compact?: boolean;
}

function PillButton({ label, isActive, onClick, compact }: PillButtonProps) {
  return (
    <button
      onClick={onClick}
      aria-pressed={isActive}
      className={`shrink-0 rounded-full font-body font-medium transition-all active:scale-95 ${
        compact ? "h-9 px-3.5 text-[12px]" : "h-10 px-5 text-[13px]"
      } ${
        isActive
          ? "bg-[#1C1917] text-white shadow-[0_4px_12px_-4px_rgba(28,25,23,0.35)]"
          : "bg-white text-[#78716C] border border-[#E7E5E4] hover:border-[#F59E0B] hover:text-[#1C1917]"
      }`}
    >
      {label}
    </button>
  );
}

interface MenuCardProps {
  item: MenuItemData;
  lang: Lang;
  qty: number;
  onAdd: () => void;
  onDec: () => void;
}

function MenuCard({ item, lang, qty, onAdd, onDec }: MenuCardProps) {
  const Icon = CATEGORY_ICONS[item.category.id] ?? Coffee;
  const tags = item.tags.filter((tag): tag is TagKey => tag in TAG_META);
  return (
    <article className="group bg-white border border-[#E7E5E4] rounded-2xl overflow-hidden hover:border-[#F59E0B]/50 hover:-translate-y-0.5 hover:shadow-[0_16px_32px_-16px_rgba(28,25,23,0.18)] transition-all duration-200">
      <Thumbnail image={item.image ?? undefined} name={item.name} Icon={Icon} />
      <div className="p-4 sm:p-5">
        <div className="flex items-baseline gap-2 flex-wrap">
          {lang === "am" ? (
            <>
              <h3 className="font-display font-semibold text-[17px] text-[#1C1917]">{item.local || item.name}</h3>
              {item.local && <span className="font-body text-[13px] text-[#A8A29E]">{item.name}</span>}
            </>
          ) : (
            <>
              <h3 className="font-display font-semibold text-[17px] text-[#1C1917]">{item.name}</h3>
              {item.local && <span className="font-body text-[13px] text-[#A8A29E]">{item.local}</span>}
            </>
          )}
        </div>
        <p className="font-body text-[13.5px] text-[#78716C] mt-1 leading-snug line-clamp-2">{item.desc}</p>
        {tags.length > 0 && (
          <div className="flex gap-1.5 mt-2.5 flex-wrap">
            {tags.map((tag) => {
              const meta = TAG_META[tag];
              const TagIcon = meta.icon;
              return (
                <span
                  key={tag}
                  className={`inline-flex items-center gap-1 text-[10.5px] font-body font-medium px-2 py-0.5 rounded-full border ${meta.className}`}
                >
                  <TagIcon className="w-3 h-3" />
                  {lang === "am" ? meta.labelAm : meta.label}
                </span>
              );
            })}
          </div>
        )}
        <div className="flex items-center justify-between mt-4">
          <span className="font-mono text-[15px] font-semibold text-[#B45309]">Br {item.price}</span>
          {qty === 0 ? (
            <button
              onClick={onAdd}
              aria-label={`Add ${item.name} to order`}
              className="flex items-center gap-1.5 font-body text-[13px] font-medium bg-[#1C1917] text-white rounded-full pl-3 pr-3.5 py-2 hover:bg-[#1C1917]/85 transition active:scale-95"
            >
              <Plus className="w-4 h-4 text-[#F59E0B]" />
              {lang === "am" ? "ጨምር" : "Add"}
            </button>
          ) : (
            <div className="flex items-center gap-1 bg-[#1C1917] text-white rounded-full p-1">
              <button
                onClick={onDec}
                aria-label={`Remove one ${item.name}`}
                className="grid place-items-center w-8 h-8 rounded-full hover:bg-white/10 transition active:scale-95"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-6 text-center font-mono text-sm">{qty}</span>
              <button
                onClick={onAdd}
                aria-label={`Add one more ${item.name}`}
                className="grid place-items-center w-8 h-8 rounded-full hover:bg-white/10 transition active:scale-95"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

interface ThumbnailProps {
  image?: string;
  name: string;
  Icon: IconType;
}

function Thumbnail({ image, name, Icon }: ThumbnailProps) {
  const [failed, setFailed] = useState(false);
  const show = Boolean(image) && !failed;
  return (
    <div className="relative h-40 sm:h-44 overflow-hidden bg-[#F4EFE5]">
      <div className="absolute inset-0 grid place-items-center">
        <Icon className="w-9 h-9 text-[#D97706]/35" strokeWidth={1.5} />
      </div>
      {show && (
        <img
          src={image}
          alt={name}
          loading="lazy"
          onError={() => setFailed(true)}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
      )}
    </div>
  );
}

interface MiniThumbProps {
  item: MenuItemData;
}

function MiniThumb({ item }: MiniThumbProps) {
  const Icon = CATEGORY_ICONS[item.category.id] ?? Coffee;
  const [failed, setFailed] = useState(false);
  const show = Boolean(item.image) && !failed;
  return (
    <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-[#F4EFE5] shrink-0">
      <div className="absolute inset-0 grid place-items-center">
        <Icon className="w-5 h-5 text-[#D97706]/35" strokeWidth={1.5} />
      </div>
      {show && (
        <img
          src={item.image ?? undefined}
          alt={item.name}
          loading="lazy"
          onError={() => setFailed(true)}
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}
    </div>
  );
}

interface MiniStepperProps {
  item: MenuItemData;
  qty: number;
  onAdd: () => void;
  onDec: () => void;
}

function MiniStepper({ item, qty, onAdd, onDec }: MiniStepperProps) {
  if (qty === 0) {
    return (
      <button
        onClick={onAdd}
        aria-label={`Add ${item.name} to order`}
        className="grid place-items-center w-9 h-9 rounded-full bg-[#1C1917] text-white hover:bg-[#1C1917]/85 transition active:scale-95"
      >
        <Plus className="w-4 h-4 text-[#F59E0B]" />
      </button>
    );
  }
  return (
    <div className="flex items-center gap-0.5 bg-[#1C1917] text-white rounded-full p-0.5">
      <button
        onClick={onDec}
        aria-label={`Remove one ${item.name}`}
        className="grid place-items-center w-7 h-7 rounded-full hover:bg-white/10 transition active:scale-95"
      >
        <Minus className="w-3 h-3" />
      </button>
      <span className="w-5 text-center font-mono text-[12px]">{qty}</span>
      <button
        onClick={onAdd}
        aria-label={`Add one more ${item.name}`}
        className="grid place-items-center w-7 h-7 rounded-full hover:bg-white/10 transition active:scale-95"
      >
        <Plus className="w-3 h-3" />
      </button>
    </div>
  );
}
