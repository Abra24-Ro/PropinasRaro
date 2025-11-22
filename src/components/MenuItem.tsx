import { Plus } from "lucide-react";
import type { MenuOption } from "../types";
import { currentFormatter } from "../utils/currentFormatter";

interface Props {
  item: MenuOption;
  addItem: (item: MenuOption) => void;
}

// Mapeo de categorías a colores
const categoryColors: Record<string, string> = {
  Comida: "bg-amber-50 text-amber-700 border-amber-200",
  Bebidas: "bg-blue-50 text-blue-700 border-blue-200",
  Postres: "bg-pink-50 text-pink-700 border-pink-200",
  Entradas: "bg-green-50 text-green-700 border-green-200",
};

export const MenuItem = ({ item, addItem }: Props) => {
  const handleAddItem = () => {
    addItem(item);
  };

  return (
    <article className="group bg-white border border-neutral-200 hover:border-neutral-300 hover:shadow-sm rounded-lg p-4 sm:p-5 transition-all duration-200">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 space-y-2">
          {/* Header con nombre y categoría */}
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-base sm:text-lg font-light tracking-wide text-neutral-900">
              {item.name}
            </h3>
            <span 
              className={`
                px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-medium tracking-wide border
                ${categoryColors[item.category] || "bg-neutral-50 text-neutral-600 border-neutral-200"}
              `}
            >
              {item.category}
            </span>
          </div>
          
          {/* Descripción */}
          <p className="text-xs sm:text-sm font-light text-neutral-500 leading-relaxed">
            {item.description}
          </p>
        </div>

        {/* Precio y botón */}
        <div className="flex flex-col items-end gap-2 sm:gap-3">
          <p className="text-lg sm:text-xl font-normal tracking-tight text-neutral-700 whitespace-nowrap tabular-nums">
            {currentFormatter.format(item.price)}
          </p>

          <button
            className="
              w-9 h-9 sm:w-10 sm:h-10 
              flex items-center justify-center 
              rounded-lg
              border border-neutral-300 
              bg-white
              hover:border-neutral-900 
              hover:bg-neutral-900 
              text-neutral-600 
              hover:text-white 
              transition-all duration-200 
              active:scale-95
              shadow-sm hover:shadow-md
              focus:outline-none focus:ring-2 focus:ring-neutral-900/20
            "
            aria-label={`Agregar ${item.name}`}
            onClick={handleAddItem}
            type="button"
          >
            <Plus className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={2} />
          </button>
        </div>
      </div>
    </article>
  );
};