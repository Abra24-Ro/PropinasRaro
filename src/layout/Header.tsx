import { UtensilsCrossed } from "lucide-react";

export const Header = () => {
  return (
    <header className="w-full bg-neutral-950 py-5 sm:py-6 border-b border-neutral-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-center gap-3">
        <UtensilsCrossed className="w-6 h-6 sm:w-7 sm:h-7 text-neutral-400" strokeWidth={1.5} />
        <h1 className="text-white text-2xl sm:text-3xl font-light tracking-widest uppercase">
          Propinas
        </h1>
      </div>
    </header>
  );
};