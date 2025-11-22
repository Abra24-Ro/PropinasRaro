import { useState, useEffect } from "react";
import type { MenuCategory, MenuOption, OrderItem } from "../types";
import type { MenuItem } from "../data/db";

export const useOrder = () => {
  // Inicializar order desde localStorage
  const [order, setOrder] = useState<OrderItem[]>(() => {
    const savedOrder = localStorage.getItem("order");
    return savedOrder ? JSON.parse(savedOrder) : [];
  });

  // Inicializar selectedOption desde localStorage
  const [selectedOption, setSelectedOption] = useState<MenuCategory>(() => {
    const savedOption = localStorage.getItem("selectedOption");
    return savedOption ? (JSON.parse(savedOption) as MenuCategory) : "Comida";
  });
  
  // Inicializar tip desde localStorage
  const [tip, setTip] = useState<number>(() => {
    const savedTip = localStorage.getItem("tip");
    return savedTip ? JSON.parse(savedTip) : 0;
  });

  // Guardar order en localStorage cada vez que cambie
  useEffect(() => {
    localStorage.setItem("order", JSON.stringify(order));
  }, [order]);

  // Guardar selectedOption en localStorage cada vez que cambie
  useEffect(() => {
    localStorage.setItem("selectedOption", JSON.stringify(selectedOption));
  }, [selectedOption]);

  // Guardar tip en localStorage cada vez que cambie
  useEffect(() => {
    localStorage.setItem("tip", JSON.stringify(tip));
  }, [tip]);

  // Calcular subtotal
  const subtotal = order.reduce(
    (total, item) => total + item.quantity * item.price,
    0
  );

  // Calcular propina
  const tipAmount = subtotal * tip;

  // Calcular total (subtotal + propina)
  const total = subtotal + tipAmount;

  const addItem = (item: MenuOption) => {
    setOrder((prevOrder) => {
      const itemExists = prevOrder.find(
        (orderItem: OrderItem) => orderItem.id === item.id
      );

      let updatedOrder: OrderItem[];

      if (itemExists) {
        updatedOrder = prevOrder.map((orderItem: OrderItem) =>
          orderItem.id === item.id
            ? { ...orderItem, quantity: orderItem.quantity + 1 }
            : orderItem
        );
      } else {
        updatedOrder = [...prevOrder, { ...item, quantity: 1 }];
      }

      return updatedOrder;
    });
  };

  const removeItem = (id: MenuItem["id"]) => {
    setOrder(order.filter((item) => item.id !== id));
    setTip(0);
  };

  const printOrder = () => {
    window.print();
    setOrder([]);
    setTip(0);
    setSelectedOption("Comida"); // Resetear a la opción por defecto
    // Limpiar localStorage después de imprimir
    localStorage.removeItem("order");
    localStorage.removeItem("tip");
    localStorage.removeItem("selectedOption");
  };

  const selectOption = (option: MenuCategory) => {
    setSelectedOption(option);
  };

  return {
    order,
    subtotal,
    tipAmount,
    total,
    tip,
    setTip,
    selectedOption,
    addItem,
    removeItem,
    printOrder,
    selectOption,
  };
};