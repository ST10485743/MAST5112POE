import React, { createContext, useContext, useState, ReactNode } from "react";

export interface Dish {
  id: string;
  name: string;
  category: "Starters" | "Specials" | "Desserts";
  price: number;
  quantity: number;
}

interface DishContextType {
  dishes: Dish[];
  selectedDishes: Dish[];
  addDish: (dish: Dish) => void;
  increaseQuantity: (id: string) => void;
  decreaseQuantity: (id: string) => void;
  clearSelection: () => void;
}

const DishContext = createContext<DishContextType>({} as DishContextType);

export const useDishes = () => useContext(DishContext);

export const DishProvider = ({ children }: { children: ReactNode }) => {
  const [selectedDishes, setSelectedDishes] = useState<Dish[]>([]);

  const dishes: Dish[] = [
    { id: "1", name: "Name of dish", category: "Starters", price: 75, quantity: 1 },
    { id: "2", name: "Name of dish", category: "Specials", price: 200, quantity: 1 },
    { id: "3", name: "Name of dish", category: "Desserts", price: 60, quantity: 1 },
  ];

  const addDish = (dish: Dish) => {
    setSelectedDishes((prev) => {
      const existing = prev.find((d) => d.id === dish.id);
      if (existing) {
        return prev.map((d) =>
          d.id === dish.id ? { ...d, quantity: d.quantity + 1 } : d
        );
      }
      return [...prev, { ...dish, quantity: 1 }];
    });
  };

  const increaseQuantity = (id: string) => {
    setSelectedDishes((prev) =>
      prev.map((d) =>
        d.id === id ? { ...d, quantity: d.quantity + 1 } : d
      )
    );
  };

  const decreaseQuantity = (id: string) => {
    setSelectedDishes((prev) =>
      prev
        .map((d) =>
          d.id === id && d.quantity > 1
            ? { ...d, quantity: d.quantity - 1 }
            : d
        )
        .filter((d) => d.quantity > 0)
    );
  };

  const clearSelection = () => {
    setSelectedDishes([]);
  };

  return (
    <DishContext.Provider
      value={{ dishes, selectedDishes, addDish, increaseQuantity, decreaseQuantity, clearSelection }}
    >
      {children}
    </DishContext.Provider>
  );
};
