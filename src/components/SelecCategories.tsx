import { Filter } from "lucide-react";
import { useOrderContext } from "../hooks/useOrderContext";
import type { MenuCategory } from "../types";

export const SelecCategories = () => {
  const { selectOption, selectedOption } = useOrderContext();

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    selectOption(e.target.value as MenuCategory);
  };

  return (
    <div className="relative group">
      <Filter
        className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400 pointer-events-none transition-colors group-focus-within:text-neutral-600"
        strokeWidth={1.5}
      />
      <select
        value={selectedOption}
        onChange={handleChange}
        className="w-full pl-11 pr-10 py-3.5 bg-white border border-neutral-200 rounded-lg text-sm font-light tracking-wide text-neutral-700 focus:outline-none focus:border-neutral-900 focus:ring-2 focus:ring-neutral-900/10 transition-all appearance-none cursor-pointer hover:border-neutral-300 hover:shadow-sm shadow-sm"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23737373'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "right 0.75rem center",
          backgroundSize: "1.25rem",
        }}
      >
        <option value="Todos">Todos los productos</option>
        <option value="Comida">Comida</option>
        <option value="Entradas">Entradas</option>
        <option value="Postres">Postres</option>
        <option value="Bebidas">Bebidas</option>
      </select>
    </div>
  );
};