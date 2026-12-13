import { useMemo, useState } from 'react';
import { Search, ShoppingBag, X } from 'lucide-react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { DishDetailModal } from './components/DishDetailModal';
import {
  BeveragesIllustration,
  CheesecakeIllustration,
  LecheFlanIllustration,
  PastriesTiramisuIllustration,
  SouthIndianDosaIllustration,
} from './components/MenuIllustrations';
import { MenuSection } from './components/MenuSection';
import { OrderDrawer, OrderLine } from './components/OrderDrawer';
import { MENU_CATEGORIES, MENU_ITEMS, MenuCategoryId, MenuItem } from './data/menuData';

type CategoryFilter = 'all' | MenuCategoryId;

export default function App() {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showNotes, setShowNotes] = useState<boolean>(true);
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const [isTrayOpen, setIsTrayOpen] = useState<boolean>(false);
  const [orderLines, setOrderLines] = useState<OrderLine[]>([]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCat = activeFilter === 'all' || item.category === activeFilter;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.allergens.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [activeFilter, searchQuery]);

  const itemsByCategory = useMemo(() => {
    return {
      southIndian: filteredItems.filter((i) => i.category === 'south-indian'),
      cakes: filteredItems.filter((i) => i.category === 'cakes'),
      pastries: filteredItems.filter((i) => i.category === 'pastries'),
      chilled: filteredItems.filter((i) => i.category === 'chilled'),
      beverages: filteredItems.filter((i) => i.category === 'beverages'),
    };
  }, [filteredItems]);

  const quantitiesByItemId = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const line of orderLines) {
      counts[line.item.id] = (counts[line.item.id] ?? 0) + line.quantity;
    }
    return counts;
  }, [orderLines]);

  const totalItemsInTray = useMemo(
    () => orderLines.reduce((sum, line) => sum + line.quantity, 0),
    [orderLines]
  );

  const handleAddToOrder = (
    item: MenuItem,
    preparation: string,
    note: string,
    quantity: number
  ) => {
    const key = `${item.id}::${preparation}::${note}`;
    setOrderLines((prev) => {
      const existing = prev.find((l) => l.key === key);
      if (existing) {
        return prev.map((l) =>
          l.key === key ? { ...l, quantity: l.quantity + quantity } : l
        );
      }
      return [...prev, { key, item, preparation, note, quantity }];
    });
  };

  const handleQuickAdd = (item: MenuItem) => {
    handleAddToOrder(item, item.preparationOptions[0] ?? 'Classic Serving', '', 1);
  };

  const handleIncrementItem = (itemId: string) => {
    const targetItem = MENU_ITEMS.find((i) => i.id === itemId);
    if (!targetItem) return;
    handleQuickAdd(targetItem);
  };

  const handleDecrementItem = (itemId: string) => {
    setOrderLines((prev) => {
      const idx = prev.map((l) => l.item.id).lastIndexOf(itemId);
      if (idx === -1) return prev;
      const target = prev[idx];
      if (target.quantity <= 1) {
        return prev.filter((_, i) => i !== idx);
      }
      return prev.map((l, i) =>
        i === idx ? { ...l, quantity: l.quantity - 1 } : l
      );
    });
  };

  const handleUpdateLineQuantity = (key: string, delta: number) => {
    setOrderLines((prev) =>
      prev
        .map((line) =>
          line.key === key ? { ...line, quantity: line.quantity + delta } : line
        )
        .filter((line) => line.quantity > 0)
    );
  };

  const handleRemoveLine = (key: string) => {
    setOrderLines((prev) => prev.filter((l) => l.key !== key));
  };

  const southIndianCat = MENU_CATEGORIES[0];
  const cakesCat = MENU_CATEGORIES[1];
  const pastriesCat = MENU_CATEGORIES[2];
  const chilledCat = MENU_CATEGORIES[3];
  const beveragesCat = MENU_CATEGORIES[4];

  const showSouthIndian = itemsByCategory.southIndian.length > 0;
  const showCakes = itemsByCategory.cakes.length > 0;
  const showPastries = itemsByCategory.pastries.length > 0;
  const showChilled = itemsByCategory.chilled.length > 0;
  const showBeverages = itemsByCategory.beverages.length > 0;
  const hasAnyResults =
    showSouthIndian || showCakes || showPastries || showChilled || showBeverages;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#EFE6D8] text-[#3B241A]">
        {/* Clean 3-Zone Top Navigation */}
        <header className="sticky top-0 z-30 bg-[#F7F1E7]/95 backdrop-blur-xs border-b border-[#DFD2BE]">
          <div className="max-w-[1180px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                setActiveFilter('all');
                setSearchQuery('');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="relative font-display text-2xl font-semibold tracking-tight text-[#3B241A] hover:text-[#9C411E] hover:-translate-y-px active:translate-y-0 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:h-[1.5px] after:w-full after:bg-[#9C411E] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200 after:ease-[cubic-bezier(0.16,1,0.3,1)] whitespace-nowrap shrink-0"
            >
              Delish Restaurant
            </a>

            <nav aria-label="Menu Categories" className="hidden md:flex items-center gap-6 text-sm font-medium">
              {(
                [
                  { id: 'south-indian', label: 'South Indian' },
                  { id: 'beverages', label: 'Beverages' },
                  { id: 'cakes', label: 'Cakes' },
                  { id: 'pastries', label: 'Pastries' },
                  { id: 'chilled', label: 'Chilled' },
                ] as const
              ).map((tab) => {
                const active = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveFilter(active ? 'all' : tab.id)}
                    className={`relative py-1 transition-colors duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'text-[#9C411E]'
                        : 'text-[#634B3F] hover:text-[#3B241A]'
                    }`}
                  >
                    {tab.label}
                    {active && (
                      <motion.span
                        layoutId="nav-active-underline"
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute left-0 right-0 -bottom-px h-[2px] bg-[#9C411E]"
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={() => setIsTrayOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#3B241A] hover:bg-[#523326] hover:-translate-y-px active:translate-y-0 text-[#FAF5ED] text-xs font-semibold rounded transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9C411E]"
            >
              <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="tabular-nums">
                Order Tray{totalItemsInTray > 0 ? ` (${totalItemsInTray})` : ''}
              </span>
            </button>
          </div>
        </header>

        <main id="top" className="flex-1 w-full max-w-[1140px] mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-10">
          {/* Quiet Restaurant Toolbar */}
          <div className="mb-5 flex flex-col lg:flex-row lg:items-center justify-between gap-3 px-1">
            {/* Category Filter Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
              {(
                [
                  { id: 'all', label: 'All Menu' },
                  { id: 'south-indian', label: 'South Indian' },
                  { id: 'beverages', label: 'Beverages' },
                  { id: 'cakes', label: 'Cakes' },
                  { id: 'pastries', label: 'Pastries' },
                  { id: 'chilled', label: 'Chilled' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded border transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    activeFilter === tab.id
                      ? 'bg-[#3B241A] text-[#FAF5ED] border-[#3B241A]'
                      : 'bg-[#FAF5ED] text-[#634B3F] border-[#D4C3AE] hover:border-[#9C411E] hover:text-[#3B241A]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              {/* Search Input */}
              <div className="relative w-full sm:w-64">
                <Search
                  className="w-4 h-4 text-[#7D6557] absolute left-0 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Find dosa, cakes, juices, chai..."
                  aria-label="Search menu items"
                  className="w-full pl-6 pr-7 py-1.5 text-sm bg-transparent border-b border-[#C7B69F] text-[#3B241A] placeholder:text-[#8A7263] focus:outline-none focus:border-[#9C411E] transition-colors duration-200"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-0 top-1/2 -translate-y-1/2 p-1 text-[#7D6557] hover:text-[#3B241A] transition-colors duration-150 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Layout Reading Mode Toggle */}
              <div className="flex items-center gap-1 p-1 bg-[#E5D9C7] rounded self-start sm:self-auto shrink-0">
                <button
                  type="button"
                  onClick={() => setShowNotes(true)}
                  className={`px-3 py-1 text-xs font-medium rounded-xs transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] whitespace-nowrap shrink-0 cursor-pointer ${
                    showNotes
                      ? 'bg-[#FAF5ED] text-[#3B241A] shadow-xs'
                      : 'text-[#634B3F] hover:text-[#3B241A]'
                  }`}
                >
                  Tasting Notes
                </button>
                <button
                  type="button"
                  onClick={() => setShowNotes(false)}
                  className={`px-3 py-1 text-xs font-medium rounded-xs transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] whitespace-nowrap shrink-0 cursor-pointer ${
                    !showNotes
                      ? 'bg-[#FAF5ED] text-[#3B241A] shadow-xs'
                      : 'text-[#634B3F] hover:text-[#3B241A]'
                  }`}
                >
                  Classic Print
                </button>
              </div>
            </div>
          </div>

          {/* Woven Terracotta Gingham Frame & Tactile Linen Menu Card */}
          <div className="gingham-frame p-3 sm:p-6 md:p-9 rounded-sm shadow-[0_20px_50px_-14px_rgba(59,36,26,0.22)]">
            <div className="linen-paper px-5 py-8 sm:px-10 sm:py-12 md:px-14 md:py-14 border border-[#DFD2BE]/80">
              {/* Rich Typographic Restaurant Masthead */}
              <header className="mb-10 pb-8 border-b border-[#DFD2BE] flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="space-y-1.5">
                  <p className="font-display italic text-[17px] text-[#9C411E] tracking-wide">
                    Kitchen, Bakehouse &amp; Juice Bar
                  </p>
                  <h1 className="font-display text-[#3B241A] leading-[0.86] select-none text-balance">
                    <span className="inline-flex items-baseline">
                      <span className="italic font-normal text-[clamp(3.3rem,6.5vw,5rem)] text-[#9C411E] mr-0.5 leading-none">
                        D
                      </span>
                      <span className="font-semibold tracking-[0.06em] uppercase text-[clamp(2.55rem,5vw,3.85rem)]">
                        elish
                      </span>
                    </span>
                    <span className="block font-sans text-[11px] sm:text-xs font-semibold tracking-[0.34em] uppercase text-[#634B3F] mt-2 pl-1">
                      Restaurant
                    </span>
                  </h1>
                </div>

                <div className="md:text-right max-w-sm space-y-1">
                  <p className="font-display text-xl sm:text-2xl font-medium text-[#3B241A] leading-snug">
                    South Indian Classics, Artisanal Bakery &amp; Fresh Presses
                  </p>
                  <p className="font-display italic text-[15px] text-[#6E5649]">
                    Prepared fresh daily from the tawa, deck oven &amp; cold press · Prices in ₹
                  </p>
                </div>
              </header>

              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeFilter}-${searchQuery.trim() ? 'search' : 'browse'}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-12"
                >
                  {/* Spread 1: South Indian (Art Left / Menu Right) */}
                  {showSouthIndian && (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                      <div className="lg:col-span-5 flex flex-col items-center">
                        <div className="w-full max-w-[350px] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:scale-[1.015]">
                          <SouthIndianDosaIllustration className="w-full h-auto" />
                        </div>
                        <p className="mt-2 font-display italic text-sm text-[#7D6557] text-center">
                          Masala Dosa on banana leaf with trio chutneys &amp; Madras filter kaapi
                        </p>
                      </div>

                      <div className="lg:col-span-7">
                        <MenuSection
                          category={southIndianCat}
                          items={itemsByCategory.southIndian}
                          showNotes={showNotes}
                          quantities={quantitiesByItemId}
                          onSelectDish={setSelectedDish}
                          onQuickAdd={handleQuickAdd}
                          onIncrement={handleIncrementItem}
                          onDecrement={handleDecrementItem}
                        />
                      </div>
                    </div>
                  )}

                  {/* Spread 2: Cakes (Menu Left / Art Right) */}
                  {showCakes && (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                      <div className="lg:col-span-7 order-2 lg:order-1">
                        <MenuSection
                          category={cakesCat}
                          items={itemsByCategory.cakes}
                          showNotes={showNotes}
                          quantities={quantitiesByItemId}
                          onSelectDish={setSelectedDish}
                          onQuickAdd={handleQuickAdd}
                          onIncrement={handleIncrementItem}
                          onDecrement={handleDecrementItem}
                        />
                      </div>

                      <div className="lg:col-span-5 order-1 lg:order-2 flex flex-col items-center">
                        <div className="w-full max-w-[330px] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:scale-[1.015]">
                          <CheesecakeIllustration className="w-full h-auto" />
                        </div>
                        <p className="mt-2 font-display italic text-sm text-[#7D6557] text-center">
                          House Strawberry Cheesecake · Baked with Madagascar vanilla
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Spread 3: Pastries (Art Left / Menu Right) */}
                  {showPastries && (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                      <div className="lg:col-span-5 flex flex-col items-center">
                        <div className="w-full max-w-[350px] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:scale-[1.015]">
                          <PastriesTiramisuIllustration className="w-full h-auto" />
                        </div>
                        <p className="mt-1 font-display italic text-sm text-[#7D6557] text-center">
                          Tiramisu &amp; jam-filled brioche · Morning &amp; afternoon bakes
                        </p>
                      </div>

                      <div className="lg:col-span-7">
                        <MenuSection
                          category={pastriesCat}
                          items={itemsByCategory.pastries}
                          showNotes={showNotes}
                          quantities={quantitiesByItemId}
                          onSelectDish={setSelectedDish}
                          onQuickAdd={handleQuickAdd}
                          onIncrement={handleIncrementItem}
                          onDecrement={handleDecrementItem}
                        />
                      </div>
                    </div>
                  )}

                  {/* Spread 4: Chilled Desserts (Menu Left / Art Right) */}
                  {showChilled && (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                      <div className="lg:col-span-7 order-2 lg:order-1">
                        <MenuSection
                          category={chilledCat}
                          items={itemsByCategory.chilled}
                          showNotes={showNotes}
                          quantities={quantitiesByItemId}
                          onSelectDish={setSelectedDish}
                          onQuickAdd={handleQuickAdd}
                          onIncrement={handleIncrementItem}
                          onDecrement={handleDecrementItem}
                        />
                      </div>

                      <div className="lg:col-span-5 order-1 lg:order-2 flex flex-col items-center">
                        <div className="w-full max-w-[270px] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:scale-[1.015]">
                          <LecheFlanIllustration className="w-full h-auto" />
                        </div>
                        <p className="mt-1 font-display italic text-sm text-[#7D6557] text-center">
                          Leche Flan w/ Cherry · Steamed golden custard &amp; amber caramel
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Spread 5: Juices & Beverages (Art Left / Menu Right) */}
                  {showBeverages && (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                      <div className="lg:col-span-5 flex flex-col items-center">
                        <div className="w-full max-w-[330px] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:scale-[1.015]">
                          <BeveragesIllustration className="w-full h-auto" />
                        </div>
                        <p className="mt-1 font-display italic text-sm text-[#7D6557] text-center">
                          Cold-pressed Valencia orange &amp; earthen kulhad masala chai
                        </p>
                      </div>

                      <div className="lg:col-span-7">
                        <MenuSection
                          category={beveragesCat}
                          items={itemsByCategory.beverages}
                          showNotes={showNotes}
                          quantities={quantitiesByItemId}
                          onSelectDish={setSelectedDish}
                          onQuickAdd={handleQuickAdd}
                          onIncrement={handleIncrementItem}
                          onDecrement={handleDecrementItem}
                        />
                      </div>
                    </div>
                  )}

                  {/* Empty Search Result Fallback */}
                  {!hasAnyResults && (
                    <div className="my-12 py-12 border-y border-[#DFD2BE] text-center space-y-3">
                      <p className="font-display text-2xl text-[#3B241A]">
                        No dishes or beverages match &ldquo;{searchQuery}&rdquo;
                      </p>
                      <p className="text-sm text-[#6E5649]">
                        Try searching for masala dosa, mango lassi, masala chai, cheesecake, or browse all sections.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSearchQuery('');
                          setActiveFilter('all');
                        }}
                        className="px-4 py-2 text-xs font-semibold bg-[#3B241A] text-[#FAF5ED] rounded hover:bg-[#523326] transition-colors duration-150 cursor-pointer"
                      >
                        Show Full Menu
                      </button>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Menu Sheet Colophon */}
              <footer className="mt-12 pt-6 border-t border-[#DFD2BE] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#7D6557]">
                <p>
                  All prices in Indian Rupees (₹) · Click any dish title for serving options
                </p>
                <p className="font-display italic text-[14px] text-[#634B3F]">
                  Prepared fresh daily · Inform our staff of nut, dairy, or gluten allergies
                </p>
              </footer>
            </div>
          </div>
        </main>

        <footer className="max-w-[1140px] w-full mx-auto px-4 sm:px-8 pb-8 pt-2 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#6E5649]">
          <span>Delish Restaurant · Open Daily 7:30 AM – 10:30 PM</span>
          <span>Dine-In Table Service &amp; Takeaway Counter</span>
        </footer>

        <DishDetailModal
          item={selectedDish}
          onClose={() => setSelectedDish(null)}
          onAddToOrder={handleAddToOrder}
        />

        <OrderDrawer
          isOpen={isTrayOpen}
          onClose={() => setIsTrayOpen(false)}
          lines={orderLines}
          onUpdateQuantity={handleUpdateLineQuantity}
          onRemoveLine={handleRemoveLine}
          onClearOrder={() => setOrderLines([])}
        />
      </div>
    </MotionConfig>
  );
}
