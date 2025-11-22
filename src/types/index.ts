export type MenuOption = {
  id: number;
  name: string;
  category: string;
  price: number;
  description: string;
};

export type OrderItem = MenuOption & {
    quantity: number;
}
export type MenuCategory = "Comida" | "Bebidas" | "Postres" | "Entradas" | "Todos";
