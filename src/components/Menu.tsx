import { menuItems } from "../data/db";
import { MenuItem } from "./MenuItem";
import { ChefHat } from "lucide-react";
import { SelecCategories } from "./SelecCategories";
import { OrderSummary } from "./OrderSummary";
import { useOrderContext } from "../hooks/useOrderContext";
import { useMemo } from "react";

export const MenuList = () => {
  const { 
    addItem, 
    order, 
    removeItem, 
    tip, 
    printOrder, 
    subtotal, 
    tipAmount, 
    total,
    selectedOption  
  } = useOrderContext();

  const filteredMenuItems = useMemo(() => {
    if (selectedOption === "Todos") {
      return menuItems;
    }
    return menuItems.filter((item) => item.category === selectedOption);
  }, [selectedOption]);

  return (
    <main className="mx-auto w-full max-w-7xl px-4 sm:px-6 py-8 sm:py-12 lg:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
        <section className="no-print order-2 lg:order-1 lg:col-span-2 space-y-6 sm:space-y-8">
          <header className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-neutral-100 flex items-center justify-center">
                <ChefHat
                  className="w-5 h-5 sm:w-5.5 sm:h-5.5 text-neutral-600"
                  strokeWidth={1.5}
                />
              </div>
              <div className="flex-1">
                <h2 className="text-2xl sm:text-3xl font-light tracking-wide text-neutral-900">
                  Menú
                </h2>
                <p className="text-neutral-400 text-xs sm:text-sm font-light tracking-wide">
                  Selecciona tus consumos
                </p>
              </div>
            </div>
            <div className="h-px bg-gradient-to-r from-neutral-200 via-neutral-300 to-transparent"></div>

            <SelecCategories />
          </header>

          <div className="space-y-3">
            {filteredMenuItems.length > 0 ? (
              filteredMenuItems.map((item) => (
                <MenuItem key={item.id} item={item} addItem={addItem} />
              ))
            ) : (
              <div className="bg-neutral-50 border border-neutral-200 rounded-lg p-10 text-center">
                <p className="text-neutral-500 text-sm">
                  No hay productos en esta categoría
                </p>
              </div>
            )}
          </div>
        </section> 

        <OrderSummary
          order={order}
          removeItem={removeItem}
          tip={tip}
          printOrder={printOrder}
          subtotal={subtotal}
          tipAmount={tipAmount}
          total={total}
        />
      </div>
    </main>
  );
};