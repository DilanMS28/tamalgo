import { useForm } from "react-hook-form"
import type { DraftOrder, Order } from "../types";
import Error from "./Error";
import { useOrderStore } from "../store/store";

export default function form() {

    const { addOrder } = useOrderStore()

    const { register, handleSubmit, formState: { errors }, reset } = useForm<Order>();

    const registerOrder = (data: DraftOrder) => {
        addOrder(data);
        reset(); //reiniciar el formulario
    }

    return (
        <form className="bg-white rounded p-10 space-y-5 shadow" onSubmit={handleSubmit(registerOrder)}>

            <div className="grid grid-cols-1 gap-3">
                <label htmlFor="name" className="font-bold">Nombre:</label>
                <input
                    type="text"
                    id="name"
                    placeholder="Ej. Luis, Carlos, Daniela"
                    {...register("name", { required: "El nombre del encargado es obligatorio" })}
                    className="border border-slate-300 p-2 rounded-lg"
                />
                {errors.name && (<Error>{errors.name?.message}</Error>)}
            </div>

            <div className="grid grid-cols-1 gap-3">
                <label htmlFor="amount" className="font-bold">Cantidad Piñas sin Chile:</label>
                <input
                    type="number"
                    inputMode="numeric"
                    id="amount"
                    placeholder="Ej. 5"
                    min={1}
                    {...register("amount", { valueAsNumber: true, required: "La cantidad de piñas es obligatoria", min: { value: 1, message: "Cantidad mayor a 0" } })}
                    className="border border-slate-300 p-2 rounded-lg" />
                {errors.amount && (<Error>{errors.amount?.message}</Error>)}
            </div>

            <div className="grid grid-cols-1 gap-3">
                <label htmlFor="amountSpicy" className="font-bold">Cantidad Piñas con Chile:</label>
                <input
                    type="number"
                    inputMode="numeric"
                    id="amountSpicy"
                    placeholder="Ej. 2"
                    min={0}
                    defaultValue={0}
                    {...register("amountSpicy", { 
                        valueAsNumber: true, 
                        min: { value: 0, message: "Cantidad mayor a cero" }, 
                        setValueAs: value => value === "" || value === undefined ? 0 : value
                    })}
                    className="border border-slate-300 p-2 rounded-lg" />
            </div>

            <input 
                type="submit" 
                value={"Agregar pedido"}
                className="disabled:opacity-10 bg-gray-400 hover:bg-gray-500 w-full p-4 font-bold uppercase text-white cursor-pointer rounded"
            />

        </form>
    )
}
