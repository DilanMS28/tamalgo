import { type ChangeEvent } from 'react'
import { useOrderStore } from '../store/store'

export default function FilterByName() {

 const filterByName = useOrderStore(state => state.filterByName);

 function handleChange(event: ChangeEvent<HTMLInputElement>) {
    filterByName(event.target.value);
 }

  return (
    <div className='bg-white shadow rounded p-2 m-5'>
      <form>
        <div className="flex items-center gap-5">
            <label htmlFor="filterName"><i className="bi bi-search text-orange-500 text-lg"></i></label>
            <input type="text" id="filterName" onChange={handleChange} placeholder='Filtrar por Nombre' className='w-full p-2'/>
        </div>
      </form>
    </div>
  )
}
