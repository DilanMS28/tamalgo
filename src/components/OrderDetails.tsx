import { useMemo } from "react";
import type { Order } from "../types";
import { formatCurrency } from "../helpers";
import { LeadingActions, SwipeableList, SwipeableListItem, SwipeAction, TrailingActions } from "react-swipeable-list";
import 'react-swipeable-list/dist/styles.css';
import { useOrderStore } from "../store/store";
import { toast } from "react-toastify";


type OrderDetailsProps = {
    order: Order
}

export default function OrderDetails({ order }: OrderDetailsProps) {

    const getOrderById = useOrderStore(state => state.getOrderById);
    const deleteOrder = useOrderStore(state => state.deleteOrder);

    const totalPay = useMemo(() => (order.amount + order.amountSpicy) * 1200, [order]);

    const leadingActions = () => (
        <LeadingActions>
          <SwipeAction onClick={()=>getOrderById(order.id)}>
            Actualizar
          </SwipeAction>
        </LeadingActions>
      );

      const trailingActions = () => (
        <TrailingActions>
          <SwipeAction
            destructive={true}
            onClick={() => {
              deleteOrder(order.id)
              toast.error("Orden Eliminada Correctamente");
            }}
          >
            Eliminar
          </SwipeAction>
        </TrailingActions>
      );

    return (
        // es necesario instalar los prop-types -> npm i prop-types para usar swipeable
        <SwipeableList>
            <SwipeableListItem
                maxSwipe={1}
                leadingActions={leadingActions()}
                trailingActions={trailingActions()}
            >
                <div className="flex items-center justify-between bg-white shadow-lg p-5 w-full border-b border-gray-200 gap-5">
                    <div className="flex justify-between items-center gap-4">
                        <div className="">
                            <div className="flex items-center justify-center rounded-full bg-lime-600 border-gray-50 w-[80px] h-[80px]">
                                <i className="bi bi-box-seam text-white text-4xl font-black"></i>
                            </div>
                        </div>
                        <div className="flex-1 space-y-2">
                            <p className="font-black text-lg">{order.name}</p>
                            <p className="text-lg">Cantidad: <span className="font-black"> {order.amount} </span></p>
                            <p className="text-lg">Cantidad con chile: <span className="font-black"> {order.amountSpicy} </span> </p>
                        </div>
                    </div>
                    <div className="">
                        <p className="font-black text-lg">{formatCurrency(totalPay)}</p>
                    </div>
                </div>
             </SwipeableListItem>
         </SwipeableList>
    )
}
