import { useState } from 'react'

export default function Dashboard({ onLogout }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="w-full h-full flex flex-col">
      <header className="flex justify-between items-center p-4 bg-blue-600 text-white">
        <h1 className="text-xl font-bold">AI 360° Dashboard</h1>
        <div className="relative">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="bg-white text-blue-600 px-3 py-1 rounded"
          >
            Menu ▾
          </button>
          {menuOpen && (
            <div className="absolute right-0 mt-2 bg-white shadow-lg rounded">
              <button
                onClick={onLogout}
                className="block px-4 py-2 text-red-600 hover:bg-gray-100 w-full text-left"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </header>
      <main className="flex-1 grid grid-cols-3 gap-4 p-6 bg-gray-50">
        <div className="p-4 bg-white shadow rounded">Tool 1</div>
        <div className="p-4 bg-white shadow rounded">Tool 2</div>
        <div className="p-4 bg-white shadow rounded">Tool 3</div>
      </main>
    </div>
  )
}
