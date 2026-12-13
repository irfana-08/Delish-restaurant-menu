import React, { useEffect, useState } from 'react';
import { Check, Minus, Plus, Trash2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { formatINR, MenuItem } from '../data/menuData';

export interface OrderLine {
  key: string;
  item: MenuItem;
  preparation: string;
  note: string;
  quantity: number;
}

interface OrderDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  lines: OrderLine[];
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveLine: (key: string) => void;
  onClearOrder: () => void;
}

export const OrderDrawer: React.FC<OrderDrawerProps> = ({
  isOpen,
  onClose,
  lines,
  onUpdateQuantity,
  onRemoveLine,
  onClearOrder,
}) => {
  const [serviceMode, setServiceMode] = useState<'dine-in' | 'takeaway'>('dine-in');
  const [tableNumber, setTableNumber] = useState<string>('4');
  const [confirmedTicket, setConfirmedTicket] = useState<{
    ticketNumber: string;
    total: number;
    mode: string;
  } | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const subtotal = lines.reduce((sum, line) => sum + line.item.price * line.quantity, 0);
  const totalCount = lines.reduce((sum, line) => sum + line.quantity, 0);

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (lines.length === 0) return;
    const ticketNum = String(Math.floor(100 + Math.random() * 899));
    setConfirmedTicket({
      ticketNumber: ticketNum,
      total: subtotal,
      mode:
        serviceMode === 'dine-in'
          ? `Dine-In · Table ${tableNumber || 'Counter'}`
          : 'Takeaway Pastry Box',
    });
    onClearOrder();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="order-drawer-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex justify-end bg-[#2C1A12]/45 backdrop-blur-[2px]"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Table Order Tray"
        >
          <motion.aside
            key="order-drawer-panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-md h-full linen-paper border-l border-[#D4C3AE] shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#E4D8C5]">
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#3B241A]">
                  Table Order Slip
                </h2>
                <p className="text-xs text-[#6E5649]">
                  {totalCount} {totalCount === 1 ? 'selection' : 'selections'} · Prices include VAT
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setConfirmedTicket(null);
                  onClose();
                }}
                aria-label="Close order tray"
                className="inline-flex items-center justify-center w-9 h-9 rounded-md text-[#634B3F] hover:text-[#3B241A] hover:bg-[#EFE6D8] transition-colors duration-150 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {confirmedTicket ? (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="border border-[#D4C3AE] bg-[#FAF5ED] rounded-md p-6 text-center space-y-3 mt-4"
                >
                  <div className="w-10 h-10 rounded-full bg-[#EFE2D2] text-[#9C411E] flex items-center justify-center mx-auto">
                    <Check className="w-5 h-5" />
                  </div>
                  <p className="text-xs uppercase tracking-[0.12em] font-semibold text-[#9C411E]">
                    Kitchen Ticket #{confirmedTicket.ticketNumber}
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-[#3B241A]">
                    Your Order is Confirmed
                  </h3>
                  <p className="text-sm text-[#634B3F] leading-relaxed">
                    {confirmedTicket.mode} · Total {formatINR(confirmedTicket.total)}. Our kitchen is preparing your selection now.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmedTicket(null);
                      onClose();
                    }}
                    className="mt-3 px-5 py-2.5 bg-[#3B241A] hover:bg-[#2A1912] text-[#FAF5ED] text-xs font-semibold rounded transition-colors duration-150 cursor-pointer"
                  >
                    Return to Menu
                  </button>
                </motion.div>
              ) : lines.length === 0 ? (
                <div className="py-16 text-center space-y-2">
                  <p className="font-display text-2xl text-[#3B241A]">Your tray is empty</p>
                  <p className="text-sm text-[#6E5649] max-w-xs mx-auto leading-relaxed">
                    Select any South Indian dish, cake, pastry, dessert, or beverage from the menu to begin a table ticket.
                  </p>
                </div>
              ) : (
                <ul className="divide-y divide-[#E4D8C5]">
                  {lines.map((line) => (
                    <li key={line.key} className="py-3.5 first:pt-0">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-medium text-[15px] text-[#3B241A]">
                            {line.item.name}
                          </p>
                          <p className="text-xs text-[#6E5649] mt-0.5">
                            {line.preparation}
                            {line.note ? ` · "${line.note}"` : ''}
                          </p>
                        </div>
                        <span className="tabular-nums text-sm font-medium text-[#3B241A] whitespace-nowrap shrink-0">
                          {formatINR(line.item.price * line.quantity)}
                        </span>
                      </div>

                      <div className="mt-2.5 flex items-center justify-between">
                        <div className="inline-flex items-center border border-[#D4C3AE] rounded bg-[#FAF5ED]">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(line.key, -1)}
                            aria-label={`Decrease quantity of ${line.item.name}`}
                            className="w-8 h-8 flex items-center justify-center text-[#564035] hover:bg-[#EFE6D8] transition-colors duration-150 cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2.5 text-xs font-semibold tabular-nums text-[#3B241A]">
                            {line.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(line.key, 1)}
                            aria-label={`Increase quantity of ${line.item.name}`}
                            className="w-8 h-8 flex items-center justify-center text-[#564035] hover:bg-[#EFE6D8] transition-colors duration-150 cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveLine(line.key)}
                          aria-label={`Remove ${line.item.name}`}
                          className="inline-flex items-center gap-1 text-xs text-[#7D6557] hover:text-[#9E332B] transition-colors duration-150 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Remove
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {lines.length > 0 && !confirmedTicket && (
              <form
                onSubmit={handleSubmitOrder}
                className="border-t border-[#D4C3AE] bg-[#F3EBDD]/85 px-6 py-5 space-y-4"
              >
                <div className="grid grid-cols-2 gap-2 p-1 bg-[#E8DCCB] rounded">
                  <button
                    type="button"
                    onClick={() => setServiceMode('dine-in')}
                    className={`py-1.5 text-xs font-semibold rounded transition-all duration-150 cursor-pointer ${
                      serviceMode === 'dine-in'
                        ? 'bg-[#FAF5ED] text-[#3B241A] shadow-xs'
                        : 'text-[#634B3F] hover:text-[#3B241A]'
                    }`}
                  >
                    Dine-In Table
                  </button>
                  <button
                    type="button"
                    onClick={() => setServiceMode('takeaway')}
                    className={`py-1.5 text-xs font-semibold rounded transition-all duration-150 cursor-pointer ${
                      serviceMode === 'takeaway'
                        ? 'bg-[#FAF5ED] text-[#3B241A] shadow-xs'
                        : 'text-[#634B3F] hover:text-[#3B241A]'
                    }`}
                  >
                    Takeaway Box
                  </button>
                </div>

                {serviceMode === 'dine-in' && (
                  <div className="flex items-center justify-between gap-3">
                    <label htmlFor="table-num" className="text-xs font-medium text-[#564035]">
                      Table Number
                    </label>
                    <input
                      id="table-num"
                      type="text"
                      value={tableNumber}
                      onChange={(e) => setTableNumber(e.target.value)}
                      maxLength={10}
                      className="w-24 px-2.5 py-1.5 text-sm text-right tabular-nums bg-[#FAF5ED] border border-[#D4C3AE] rounded text-[#3B241A] focus:outline-none focus:border-[#9C411E] transition-colors duration-150"
                    />
                  </div>
                )}

                <div className="flex items-baseline justify-between pt-1 border-t border-dotted border-[#C7B69F]">
                  <span className="text-sm font-medium text-[#564035]">Order Subtotal</span>
                  <span className="text-lg font-bold tabular-nums text-[#3B241A]">
                    {formatINR(subtotal)}
                  </span>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 px-5 bg-[#9C411E] hover:bg-[#823416] hover:-translate-y-px active:translate-y-0 text-[#FAF5ED] text-sm font-semibold rounded transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer"
                >
                  Send Order to Kitchen
                </button>
              </form>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
