import React, { useState } from 'react'
import BookCard from './components/BookCard'
import SearchBar from './components/SearchBar'

export default function App(){
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')

  const searchBooks = async (q) => {
    if(!q) return
    setLoading(true)
    setError('')
    setBooks([])
    try{
      const res = await fetch(`https://openlibrary.org/search.json?title=${encodeURIComponent(q)}&limit=20`)
      if(!res.ok) throw new Error('Failed to fetch')
      const data = await res.json()
      if(!data.docs || data.docs.length === 0){
        setBooks([])
      } else {
        const mapped = data.docs.map(d => ({
          key: d.key,
          title: d.title,
          author: d.author_name ? d.author_name.join(', ') : 'Unknown',
          year: d.first_publish_year || '—',
          cover_i: d.cover_i
        }))
        setBooks(mapped)
      }
    } catch(err){
      console.error(err)
      setError('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-gradient-to-r from-indigo-600 to-pink-500 text-white py-8">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold">Book Finder</h1>
          <p className="mt-2 opacity-90">Search books quickly using Open Library</p>
        </div>
      </header>

      <main className="container mx-auto px-4 -mt-12 mb-12">
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <SearchBar
            query={query}
            setQuery={setQuery}
            onSearch={() => searchBooks(query)}
          />

          {loading && (
            <div className="mt-6 flex justify-center">
              <div className="loader ease-linear rounded-full border-4 border-t-4 border-gray-200 h-12 w-12"></div>
            </div>
          )}

          {error && <p className="mt-6 text-red-500">{error}</p>}

          {!loading && !error && books.length === 0 && query && (
            <p className="mt-6 text-center text-gray-500">No results found for "<span className='font-semibold'>{query}</span>"</p>
          )}

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {books.map(b => <BookCard key={b.key} book={b} />)}
          </div>
        </div>
      </main>

      <footer className="mt-auto text-center py-6 text-sm text-gray-500">
        Happy Searching
      </footer>

      <style>{`
        .loader {
          border-top-color: #6366f1;
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  )
}
