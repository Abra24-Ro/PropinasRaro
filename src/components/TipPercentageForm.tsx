import { useOrderContext } from "../hooks/useOrderContext";


const tipOptions = [
  { id: "tip-10", value: 0.1, label: "10%" },
  { id: "tip-20", value: 0.2, label: "20%" },
  { id: "tip-50", value: 0.5, label: "50%" },
];

export const TipPercentageForm = () => {
  const { setTip, tip } = useOrderContext(); // Cambia useOrder por useOrderContext

  return (
    <form className="space-y-3">
      <p className="text-sm font-light text-neutral-700 tracking-wide">
        Propina
      </p>

      <div className="grid grid-cols-3 gap-2">
        {tipOptions.map((option) => (
          <label
            key={option.id}
            htmlFor={option.id}
            className="cursor-pointer select-none"
          >
            <input
              type="radio"
              id={option.id}
              name="tipPercentage"
              value={option.value}
              className="peer sr-only"
              checked={tip === option.value}
              onChange={(e) => setTip(Number(e.target.value))}
            />

            <span
              className="
                block rounded-lg py-2
                text-center text-sm font-light tracking-wide
                border border-neutral-300 bg-white text-neutral-700
                transition-all

                peer-checked:bg-neutral-900 
                peer-checked:text-white 
                peer-checked:border-neutral-900
              "
            >
              {option.label}
            </span>
          </label>
        ))}
      </div>

      <p className="text-xs text-neutral-400 tracking-wide">
        Selecciona una opción de propina.
      </p>
    </form>
  );
};