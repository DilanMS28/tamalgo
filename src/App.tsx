import Form from "./components/Form";
import NavBar from "./components/NavBar";
import OrderList from "./components/OrderList";
import 'bootstrap-icons/font/bootstrap-icons.css';
import OrdersTracker from "./components/OrdersTracker";
import { useOrderStore } from "./store/store";

export default function App() {

  const orders = useOrderStore(state => state.orders);

  return (
    <>
      <NavBar />

      <section className="bg-orange-500 py-20 px-5">
        <div className="max-w-4xl mx-auto">
          <Form />
        </div>
      </section>

      <section className="p-20 px-5 border-b border-gray-200 shadow-sm">
        <div className="max-w-4xl mx-auto">
          <OrdersTracker />
        </div>
      </section>

      {orders.length && (
        <section className="py-20 px-5">
          <div className="max-w-4xl mx-auto">
            < OrderList />
          </div>
        </section>
      )}
    </>
  )
}

