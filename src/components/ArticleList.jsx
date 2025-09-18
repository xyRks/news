import React from 'react'
import { Link } from 'react-router-dom'

export default function ArticleList({ articles }) {
  return (
    <ul className="list">
      {articles.map((article) => (
        <li key={article.id} className="card card--row">
          <Link to={`/news/${article.id}`} style={{ display: 'contents' }}>
            <img className="card__image" src={article.image} alt="" />
            <div className="card__body">
              <div className="card__top">
                <span className="badge">{article.category}</span>
                <span className="meta">{article.time}</span>
              </div>
              <h3 className="card__title">{article.title}</h3>
              <p className="card__summary">{article.summary}</p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  )
}
