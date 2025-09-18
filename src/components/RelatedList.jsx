import React from 'react'
import { Link } from 'react-router-dom'

export default function RelatedList({ related }) {
  return (
    <ul className="related">
      {related.map((r) => (
        <li key={r.id} className="related__item">
          <Link to={`/news/${r.id}`} className="related__link">
            <img className="related__thumb" src={r.image} alt="" />
            <div className="related__text">
              <span className="badge">{r.category}</span>
              <h4 className="related__title">{r.title}</h4>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  )
}
