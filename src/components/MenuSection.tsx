import React from 'react';
import { Minus, Plus } from 'lucide-react';
import { formatINR, MenuCategory, MenuItem } from '../data/menuData';
import { OrnamentalDivider } from './MenuIllustrations';

interface MenuSectionProps {
  category: MenuCategory;
  items: MenuItem[];
  showNotes: boolean;
  quantities: Record<string, number>;
  onSelectDish: (item: MenuItem) => void;
  onQuickAdd: (item: MenuItem) => void;
  onIncrement: (itemId: string) => void;
  onDecrement: (itemId: string) => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({
  category,
  items,
  showNotes,
  quantities,
  onSelectDish,
  onQuickAdd,
  onIncrement,
  onDecrement,
}) => {
  if (items.length === 0) return null;

  return (
    <section aria-labelledby={`heading-${category.id}`} className="w-full">
      <OrnamentalDivider className="mb-3" />

      <div className="mb-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2
            id={`heading-${category.id}`}
            className="text-xl sm:text-[22px] font-bold tracking-[0.06em] text-[#9C411E]"
          >
            {category.title}
          </h2>
          <span className="text-xs italic text-[#6E5649] font-display text-[15px]">
            {category.batchNote}
          </span>
        </div>
        {showNotes && (
          <p className="mt-1 text-[13px] text-[#6E5649] leading-relaxed">
            {category.subtitle}
          </p>
        )}
      </div>

      <ul className="divide-y divide-[#E4D8C5]/70">
        {items.map((item) => {
          const qty = quantities[item.id] ?? 0;

          return (
            <li
              key={item.id}
              className="group -mx-2.5 px-2.5 py-2.5 first:pt-1.5 last:pb-1.5 rounded-sm hover:bg-[#EFE5D5]/75 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]"
            >
              <div className="flex items-baseline gap-2">
                <button
                  type="button"
                  onClick={() => onSelectDish(item)}
                  className="text-left font-medium text-[16px] sm:text-[17px] text-[#3B241A] group-hover:text-[#9C411E] group-hover:translate-x-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9C411E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F3EA] rounded-sm transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer"
                >
                  {item.name}
                </button>

                <span
                  aria-hidden="true"
                  className="flex-1 min-w-[20px] border-b border-dotted border-[#C7B69F] group-hover:border-[#A88E72] translate-y-[-3px] transition-colors duration-200"
                />

                <span className="tabular-nums font-medium text-[15px] sm:text-[16px] text-[#3B241A] whitespace-nowrap shrink-0 transition-colors duration-200 group-hover:text-[#7A3419]">
                  {formatINR(item.price)}
                </span>

                <div className="ml-2 shrink-0 flex items-center">
                  {qty === 0 ? (
                    <button
                      type="button"
                      onClick={() => onQuickAdd(item)}
                      aria-label={`Add ${item.name} to order`}
                      className="inline-flex items-center justify-center min-h-[32px] px-2.5 py-1 text-xs font-medium text-[#7A3419] hover:text-[#FAF5ED] hover:bg-[#9C411E] border border-[#D4C3AE] hover:border-[#9C411E] hover:-translate-y-px active:translate-y-0 rounded transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9C411E]"
                    >
                      <Plus className="w-3.5 h-3.5 mr-1 transition-transform duration-200 group-hover:rotate-90" aria-hidden="true" />
                      Add
                    </button>
                  ) : (
                    <div
                      className="inline-flex items-center border border-[#9C411E] rounded bg-[#FAF5ED] transition-shadow duration-200 shadow-xs"
                      role="group"
                      aria-label={`${item.name} quantity`}
                    >
                      <button
                        type="button"
                        onClick={() => onDecrement(item.id)}
                        aria-label={`Remove one ${item.name}`}
                        className="inline-flex items-center justify-center w-7 h-7 text-[#9C411E] hover:bg-[#9C411E] hover:text-[#FAF5ED] transition-colors duration-150 cursor-pointer"
                      >
                        <Minus className="w-3 h-3" aria-hidden="true" />
                      </button>
                      <span className="px-2 text-xs font-semibold tabular-nums text-[#3B241A]">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => onIncrement(item.id)}
                        aria-label={`Add one more ${item.name}`}
                        className="inline-flex items-center justify-center w-7 h-7 text-[#9C411E] hover:bg-[#9C411E] hover:text-[#FAF5ED] transition-colors duration-150 cursor-pointer"
                      >
                        <Plus className="w-3 h-3" aria-hidden="true" />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {showNotes && (
                <div className="mt-1 pr-20 transition-opacity duration-200">
                  <p className="text-[13px] text-[#634B3F] leading-[1.55]">
                    {item.description}
                  </p>
                  <p className="mt-0.5 text-[11.5px] text-[#7D6557]">
                    {item.featured ? 'House Favorite · ' : ''}
                    {item.servingNote} · {item.allergens}
                  </p>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
};
