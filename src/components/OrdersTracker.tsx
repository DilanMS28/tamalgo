import { useMemo } from "react";
import { useOrderStore } from "../store/store";
import OrderDisplay from "./OrderDisplay";

export default function OrdersTracker() {

    const orders = useOrderStore(state => state.orders)

    const amount = useMemo(() => orders.reduce((total, order) => order.amount !== 0 ? total + order.amount : total, 0), [orders])
    const amountSpicy = useMemo(() => orders.reduce((total, order) => order.amountSpicy !== 0 ? total + order.amountSpicy : total, 0), [orders])
    const totalAmount = useMemo(() => amount + amountSpicy, [amount, amountSpicy])
    return (
        <div>
            <h2 className="text-3xl font-black text-center">Resumen de Pedidos</h2>

            <div className="flex items-center justify-between gap-2 mt-5">
                <OrderDisplay amount={totalAmount} text={"Total"} />
                <OrderDisplay amount={amount} text={"Sin Chile"} />
                <OrderDisplay amount={amountSpicy} text={"Con Chile"} />
            </div>

        </div>
    )
}
