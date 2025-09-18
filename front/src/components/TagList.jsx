import React from 'react'

export default function TagList({ categories }) {
  return (
    <div className="tags">
      {categories.map((category) => (
        <a key={category} href="#" className="tag">#{category}</a>
      ))}
    </div>
  )
}
