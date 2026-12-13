import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { formatINR, MenuItem } from '../data/menuData';
import {
  BeveragesIllustration,
  CheesecakeIllustration,
  LecheFlanIllustration,
  PastriesTiramisuIllustration,
  SouthIndianDosaIllustration,
} from './MenuIllustrations';

interface DishDetailModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onAddToOrder: (item: MenuItem, preparation: string, note: string, quantity: number) => void;
}

export const DishDetailModal: React.FC<DishDetailModalProps> = ({
  item,
  onClose,
  onAddToOrder,
}) => {
  const [selectedPrep, setSelectedPrep] = useState<string>('');
  const [note, setNote] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);

  useEffect(() => {
    if (item) {
      setSelectedPrep(item.preparationOptions[0] ?? '');
      setNote('');
      setQuantity(1);
    }
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [item, onClose]);

  const renderCategoryArt = (dish: MenuItem) => {
    if (dish.category === 'south-indian') {
      return <SouthIndianDosaIllustration className="w-56 h-auto mx-auto" />;
    }
    if (dish.category === 'cakes') {
      return <CheesecakeIllustration className="w-48 h-auto mx-auto" />;
    }
    if (dish.category === 'pastries') {
      return <PastriesTiramisuIllustration className="w-52 h-auto mx-auto" />;
    }
    if (dish.category === 'beverages') {
      return <BeveragesIllustration className="w-52 h-auto mx-auto" />;
    }
    return <LecheFlanIllustration className="w-44 h-auto mx-auto" />;
  };

  const getCategoryLabel = (cat: MenuItem['category']) => {
    if (cat === 'south-indian') return 'South Indian';
    if (cat === 'cakes') return 'Cakes';
    if (cat === 'pastries') return 'Pastries';
    if (cat === 'beverages') return 'Juices & Beverages';
    return 'Chilled Desserts';
  };

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          key="dish-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2C1A12]/50 backdrop-blur-[2px]"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-dish-title"
        >
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 6 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-lg linen-paper border border-[#D4C3AE] rounded-lg shadow-[0_24px_60px_-12px_rgba(44,26,18,0.35)] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#E4D8C5]">
              <span className="text-xs uppercase tracking-[0.12em] font-semibold text-[#9C411E]">
                {getCategoryLabel(item.category)} · {item.featured ? 'House Favorite' : 'Fresh Selection'}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close tasting note"
                className="inline-flex items-center justify-center w-9 h-9 rounded-md text-[#634B3F] hover:text-[#3B241A] hover:bg-[#EFE6D8] transition-colors duration-150 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div className="bg-[#F3EBDD]/70 border border-[#E6DAC8] rounded-md py-4 px-6">
                {renderCategoryArt(item)}
              </div>

              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <h3
                    id="modal-dish-title"
                    className="font-display text-3xl font-semibold text-[#3B241A] leading-tight"
                  >
                    {item.name}
                  </h3>
                  <span className="tabular-nums font-semibold text-lg text-[#9C411E] whitespace-nowrap shrink-0">
                    {formatINR(item.price)}
                  </span>
                </div>

                <p className="mt-2 text-[15px] text-[#564035] leading-relaxed">
                  {item.description}
                </p>

                <p className="mt-2 text-xs text-[#7D6557]">
                  {item.servingNote} · {item.allergens}
                </p>
              </div>

              {item.preparationOptions.length > 0 && (
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#634B3F] mb-2">
                    Serving Preference
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {item.preparationOptions.map((option) => {
                      const active = selectedPrep === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setSelectedPrep(option)}
                          className={`px-3 py-1.5 text-xs font-medium rounded border transition-all duration-150 cursor-pointer ${
                            active
                              ? 'bg-[#3B241A] text-[#FAF5ED] border-[#3B241A]'
                              : 'bg-[#FAF5ED] text-[#564035] border-[#D4C3AE] hover:border-[#9C411E] hover:-translate-y-px'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div>
                <label
                  htmlFor="dish-kitchen-note"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#634B3F] mb-1.5"
                >
                  Kitchen Note (Optional)
                </label>
                <input
                  id="dish-kitchen-note"
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="e.g., Extra sambar, mild spice, packed separately"
                  maxLength={100}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF5ED] border border-[#D4C3AE] rounded text-[#3B241A] placeholder:text-[#9A8476] focus:outline-none focus:border-[#9C411E] transition-colors duration-150"
                />
              </div>

              <div className="flex items-center justify-between gap-4 pt-2 border-t border-[#E4D8C5]">
                <div className="inline-flex items-center border border-[#D4C3AE] rounded bg-[#FAF5ED]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-10 h-10 text-base font-medium text-[#3B241A] hover:bg-[#EFE6D8] transition-colors duration-150 cursor-pointer"
                  >
                    −
                  </button>
                  <span className="w-9 text-center text-sm font-semibold tabular-nums text-[#3B241A]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="w-10 h-10 text-base font-medium text-[#3B241A] hover:bg-[#EFE6D8] transition-colors duration-150 cursor-pointer"
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onAddToOrder(item, selectedPrep, note.trim(), quantity);
                    onClose();
                  }}
                  className="flex-1 py-2.5 px-5 bg-[#9C411E] hover:bg-[#823416] hover:-translate-y-px active:translate-y-0 text-[#FAF5ED] text-sm font-semibold rounded transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer whitespace-nowrap"
                >
                  Add to Tray · {formatINR(item.price * quantity)}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
