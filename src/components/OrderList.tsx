import { useOrderStore } from "../store/store"
import OrderDetails from "./OrderDetails";

export default function OrderList() {

    const orders = useOrderStore(state => state.orders);

    return (
        <div className='max-h-[500px] overflow-y-auto'>
            <h2 className='font-black text-3xl text-center'>Listado de Ordenes</h2>
            <p className='text-xl mt-2 mb-10 text-center'>Administra los encargos</p>

            {
                orders.map(order => (
                    <OrderDetails
                        key={order.id}
                        order={order}
                    />
                ))
            }
        </div>
    )
}
