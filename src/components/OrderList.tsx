import { useOrderStore } from "../store/store"
import OrderDetails from "./OrderDetails";

export default function OrderList() {

    const orders = useOrderStore(state => state.orders);
    const filterName = useOrderStore(state => state.filterName);

    const filteredOrders = filterName ? orders.filter(order => order.name.toLowerCase().includes(filterName.toLowerCase())) : orders;

    return (
        <div className='max-h-[500px] overflow-y-auto'>

            {
                filteredOrders.map(order => (
                    <OrderDetails
                        key={order.id}
                        order={order}
                    />
                ))
            }
        </div>
    )
}
