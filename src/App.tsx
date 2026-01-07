import Form from "./components/Form";
import NavBar from "./components/NavBar";
import OrderList from "./components/OrderList";
import 'bootstrap-icons/font/bootstrap-icons.css';

export default function App() {

  return (
    <>
      <NavBar />

      <section className="bg-orange-500 py-20 px-5">
        <div className="max-w-4xl mx-auto">
          <Form />
        </div>
      </section>

      <section className="py-20 px-5">
        <div className="max-w-4xl mx-auto">
          < OrderList/>
        </div>
      </section>

    </>
  )
}

