import { useMemo } from "react";
import { useOrderStore } from "../store/store"

export default function NavBar() {

  const resetOrders = useOrderStore(state=>state.resetOrders);
  const orders = useOrderStore(state=>state.orders);

  const canRestartApp = useMemo(()=> orders.length, [orders]);

  return (
    <header className="bg-lime-600">
      <div className="max-w-4xl mx-auto flex items-center justify-between p-8">
        <h1 className="text-4xl text-white font-bold">TamalGO!</h1>

        <button type="button" disabled={!canRestartApp} onClick={resetOrders}  className="disabled:opacity-50 bg-orange-500 hover:bg-orange-600 text-white p-4 rounded font-bold text-sm cursor-pointer uppercase">
          Reiniciar App
        </button>
      </div>
    </header>
  )
}