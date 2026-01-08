import Form from "./components/Form";
import NavBar from "./components/NavBar";
import OrderList from "./components/OrderList";
import 'bootstrap-icons/font/bootstrap-icons.css';
import OrdersTracker from "./components/OrdersTracker";
import { useOrderStore } from "./store/store";
import FilterByName from "./components/FilterByName";
import Footer from "./components/Footer";
import { ToastContainer } from "react-toastify";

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

      {orders.length > 0 && (
        <section className="py-20 px-5">
          <h2 className='font-black text-3xl text-center'>Listado de Ordenes</h2>
          <p className='text-xl mt-2 mb-10 text-center'>Administra los encargos</p>

          <div className="max-w-4xl mx-auto">
            <FilterByName />
            < OrderList />
          </div>
        </section>
      )
      }

      <Footer />
      <ToastContainer />
    </>
  )
}

