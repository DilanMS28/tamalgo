import { create } from "zustand";
import type { DraftOrder, Order } from "../types";
import { v4 as uuidv4 } from "uuid";
import { devtools } from "zustand/middleware";

type OrderState = {
  orders: Order[];
  addOrder: (data: DraftOrder) => void;
};

const createOrder = (order: DraftOrder): Order => {
  return {
    ...order,
    id: uuidv4(),
  };
};

export const useOrderStore = create<OrderState>()(
  devtools((set) => ({
    orders: [],
    addOrder: (data) => {
      const newOrder = createOrder(data);
      set((state) => ({
        orders: [...state.orders, newOrder],
      }));
    },
  }))
);
