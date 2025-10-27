import React from 'react'

function coverUrl(cover_i){
  return cover_i ? `https://covers.openlibrary.org/b/id/${cover_i}-L.jpg` : '/src/placeholder-book.png'
}

export default function BookCard({book}){
  return (
    <div className="flex gap-4 p-4 rounded-xl border border-gray-100 hover:shadow-lg transition">
      <img
        src={coverUrl(book.cover_i)}
        alt={book.title}
        className="w-24 h-32 object-cover rounded"
        onError={(e)=>{ e.target.src = '/src/placeholder-book.png' }}
      />
      <div className="flex-1">
        <h3 className="font-semibold">{book.title}</h3>
        <p className="text-sm text-gray-600 mt-1">{book.author}</p>
        <p className="text-xs text-gray-400 mt-2">First published: {book.year}</p>
      </div>
    </div>
  )
}
