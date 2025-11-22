import { Printer, UtensilsCrossed } from "lucide-react";
import { OrderContents } from "./OrderContents";
import type { OrderItem } from "../types";
import type { MenuItem } from "../data/db";
import { currentFormatter } from "../utils/currentFormatter";
import { TipPercentageForm } from "./TipPercentageForm";

interface Props {
  order: OrderItem[];
  removeItem: (id: MenuItem["id"]) => void;
  tip: number;
  printOrder: () => void;
  subtotal: number;      // Agregar
  tipAmount: number;     // Agregar
  total: number;         // Agregar
}

export const OrderSummary = ({ 
  order, 
  removeItem, 

  printOrder,
  subtotal,    // Agregar
  tipAmount,   // Agregar
  total        // Agregar
}: Props) => {
  return (
    <section className="print-order order-1 lg:order-2 lg:col-span-1">
      {/* PANEL STICKY */}
      <div className="lg:sticky lg:top-6 flex flex-col max-h-[calc(100vh-3rem)] space-y-4">
        {/* HEADER FIJO */}
        <header className="pb-3 border-b border-neutral-200">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-11 h-11 rounded-xl bg-neutral-100 flex items-center justify-center shadow-sm">
              <UtensilsCrossed
                className="w-5 h-5 text-neutral-600"
                strokeWidth={1.5}
              />
            </div>

            <div className="flex-1">
              <h2 className="text-2xl sm:text-3xl font-light tracking-wide text-neutral-900">
                Consumo
              </h2>
              <p className="text-neutral-500 text-sm font-light">
                Tu pedido actual
              </p>
            </div>
          </div>
        </header>

        {/* FORMULARIO DE PROPINA (debajo del header) */}
        <div className="px-1 no-print">
          <TipPercentageForm />
        </div>

        {/* CONTENIDO SCROLLEABLE */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-1">
          {order.length === 0 ? (
            <div className="bg-neutral-50 border border-neutral-200 rounded-lg p-10 min-h-[200px] flex flex-col items-center justify-center gap-5 shadow-sm">
              <div className="w-16 h-16 rounded-full bg-white border border-neutral-200 flex items-center justify-center shadow-sm">
                <UtensilsCrossed
                  className="w-7 h-7 text-neutral-300"
                  strokeWidth={1}
                />
              </div>

              <div className="text-center space-y-1">
                <p className="text-neutral-500 text-sm">Sin elementos</p>
                <p className="text-neutral-400 text-xs">
                  Agrega items del menú
                </p>
              </div>
            </div>
          ) : (
            <>
              {/* Lista de items */}
              <div className="bg-white border border-neutral-200 rounded-lg p-4 shadow-sm">
                <OrderContents order={order} removeItem={removeItem} />
              </div>

              {/* Totales */}
              <div className="border border-neutral-200 rounded-lg p-6 bg-white shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-light text-neutral-500">
                    Subtotal
                  </span>
                  <span className="text-lg font-light text-neutral-900 tabular-nums">
                    {currentFormatter.format(subtotal)}
                  </span>
                </div>

                <div className="h-px bg-neutral-200" />

                <div className="flex items-center justify-between">
                  <span className="text-sm font-light text-neutral-500">
                    Propina
                  </span>
                  <span className="text-lg font-light text-neutral-900 tabular-nums">
                    {currentFormatter.format(tipAmount)}
                  </span>
                </div>

                <div className="h-px bg-neutral-200" />

                <div className="flex items-center justify-between pt-1">
                  <span className="text-base font-light text-neutral-900">
                    Total
                  </span>
                  <span className="text-3xl font-light text-neutral-900 tabular-nums">
                    {currentFormatter.format(total)}
                  </span>
                </div>
              </div>
            </>
          )}
        </div>

        {/* BOTÓN FIJO */}
        {order.length > 0 && (
          <button
            onClick={printOrder}
            disabled={order.length === 0}
            className={`
              no-print
              w-full py-4
              bg-neutral-900 text-white 
              rounded-lg
              text-sm font-light tracking-wide
              flex items-center justify-center gap-2
              hover:bg-neutral-800
              transition-all
              shadow-sm hover:shadow-md
              focus:outline-none
              focus:ring-2 focus:ring-neutral-900/20
              ${order.length === 0 ? "opacity-50 cursor-not-allowed" : ""}`}
          >
            <Printer className="w-4 h-4" />
            Imprimir pedido
          </button>
        )}
      </div>
    </section>
  );
};