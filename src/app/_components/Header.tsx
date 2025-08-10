

export default function Header() {
 

  return (
    <header className="bg-white shadow-md px-4 py-3 flex items-center justify-between">
      <h1 className="text-xl font-bold text-gray-800">My App</h1>
      
      <form action="/search" method="GET" className="flex items-center space-x-2">
        <input
          type="text"
          name="q"
          placeholder="Search..."
          className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <button
          type="submit"
          className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition"
        >
          Search
        </button>
      </form>
    </header>
  );
}
