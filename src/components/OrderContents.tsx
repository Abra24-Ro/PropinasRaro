import { X, Minus, Plus } from "lucide-react";
import type { OrderItem } from "../types";
import { currentFormatter } from "../utils/currentFormatter";
import type { MenuItem } from "../data/db";

interface Props {
  order: OrderItem[];
  removeItem: (id: MenuItem['id']) => void;
}

export const OrderContents = ({ order, removeItem }: Props) => {
  return (
    <div className="space-y-3">
      {order.map((item) => (
        <article
          key={item.id}
          className="group bg-white border border-neutral-200 rounded-sm p-4 transition-all duration-200"
        >
          <div className="flex items-start justify-between gap-3 mb-3">
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-light tracking-wide text-neutral-900 truncate">
                {item.name}
              </h4>
              <p className="text-xs font-light text-neutral-400 mt-0.5">
                {currentFormatter.format(item.price)} c/u
              </p>
            </div>

            <button
              className="cursor-pointer group-hover:bg-neutral-100 w-6 h-6 flex items-center justify-center rounded-full hover:bg-neutral-100 text-neutral-400 hover:text-neutral-600 transition-all shrink-0"
              aria-label={`Eliminar ${item.name}`}
              onClick={() => removeItem(item.id)}
            >
              <X className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button
                className="cursor-pointer w-7 h-7 flex items-center justify-center rounded-full border border-neutral-300 hover:border-neutral-900 hover:bg-neutral-900 text-neutral-400 hover:text-white transition-all"
                aria-label="Disminuir cantidad"
              >
                <Minus className="w-3.5 h-3.5" strokeWidth={1.5} />
              </button>

              <span className="text-sm font-light text-neutral-700 w-8 text-center">
                {item.quantity}
              </span>

              <button
                className="cursor-pointer w-7 h-7 flex items-center justify-center rounded-full border border-neutral-300 hover:border-neutral-900 hover:bg-neutral-900 text-neutral-400 hover:text-white transition-all"
                aria-label="Aumentar cantidad"
              >
                <Plus className="w-3.5 h-3.5" strokeWidth={1.5} />
              </button>
            </div>

            <p className="text-base font-light tracking-wide text-neutral-900">
              {currentFormatter.format(item.price * item.quantity)}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
};
