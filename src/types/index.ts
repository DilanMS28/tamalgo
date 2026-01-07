export type Order = {
    id: string;
    name: string;
    amount: number;
    amountSpicy: number
}

export type DraftOrder = Omit<Order, "id">;