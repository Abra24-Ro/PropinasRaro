import { createContext } from "react";
import type { useOrder } from "../hooks/useOrder";

type OrderContextType = ReturnType<typeof useOrder>;

export const OrderContext = createContext<OrderContextType | undefined>(undefined);