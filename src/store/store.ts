import { create } from "zustand";
import type { DraftOrder, Order } from "../types";
import { v4 as uuidv4 } from "uuid";
import { devtools, persist } from "zustand/middleware";

type OrderState = {
  orders: Order[];
  activeId: Order["id"];
  filterName: string;
  addOrder: (data: DraftOrder) => void;
  getOrderById: (id: Order["id"]) => void;
  updateOrder: (data: DraftOrder) => void;
  deleteOrder: (id: Order["id"]) => void;
  filterByName: (name: string) => void;
  resetOrders: () => void;
};

const createOrder = (order: DraftOrder): Order => {
  return {
    ...order,
    id: uuidv4(),
  };
};

export const useOrderStore = create<OrderState>()(
  devtools(
    persist(
      (set) => ({
        orders: [],
        activeId: "",
        filterName: "",
        addOrder: (data) => {
          const newOrder = createOrder(data);
          set((state) => ({
            orders: [...state.orders, newOrder],
          }));
        },

        getOrderById: (id) => {
          set(() => ({
            activeId: id,
          }));
        },

        updateOrder: (data) => {
          set((state) => ({
            orders: state.orders.map((order) =>
              order.id === state.activeId
                ? { id: state.activeId, ...data }
                : order
            ),
            activeId: "",
          }));
        },

        deleteOrder: (id) => {
          set((state) => ({
            orders: state.orders.filter((order) => order.id !== id),
          }));
        },

        filterByName: (name) => {
          set(() => ({
            filterName: name,
          }));
        },

        resetOrders: () => {
          set(() => ({
            orders: [],
            activeId: "",
            filterName: "",
          }));
          useOrderStore.persist.clearStorage()//limpiar el storage
        },
      }),
      {
        name: "order-storage",
        partialize: (state) => ({ orders: state.orders }),
      }
    )
  )
);
