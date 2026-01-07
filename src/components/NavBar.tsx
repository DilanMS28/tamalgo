
export default function NavBar() {
  return (
    <header className="bg-lime-600">
      <div className="max-w-4xl mx-auto flex items-center justify-between p-8">
        <h1 className="text-4xl text-white font-bold">TamalGO!</h1>

        <button type="button" className="bg-orange-500 hover:bg-orange-600 text-white p-4 rounded font-bold text-sm cursor-pointer uppercase">
          Reiniciar App
        </button>
      </div>
    </header>
  )
}