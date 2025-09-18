import React from 'react'

export default function NavLinks({ categories }) {
  return (
    <nav className="nav">
      {categories.map((category) => (
        <a key={category} href="#" className="nav__link">{category}</a>
      ))}
    </nav>
  )
}
