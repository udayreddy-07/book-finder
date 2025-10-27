import React from 'react'

export default function SearchBar({query, setQuery, onSearch}){
  const handleKey = (e) => {
    if(e.key === 'Enter') onSearch()
  }

  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <div className="flex-1">
        <input
          value={query}
          onChange={(e)=>setQuery(e.target.value)}
          onKeyDown={handleKey}
          placeholder="Search by book title... e.g. 'The Hobbit'"
          className="w-full px-4 py-3 rounded-xl border border-gray-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
      </div>
      <div>
        <button
          onClick={onSearch}
          className="px-5 py-3 rounded-xl bg-indigo-600 text-white font-semibold shadow hover:brightness-105"
        >
          Search
        </button>
      </div>
    </div>
  )
}
