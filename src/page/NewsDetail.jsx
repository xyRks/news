import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { mockArticles, categories } from '../MockData/data'
import './NewsDetail.css'
import NavLinks from '../components/NavLinks'
import TagList from '../components/TagList'
import RelatedList from '../components/RelatedList'

export default function NewsDetail() {
  const { id } = useParams()
  const articleId = Number(id)
  const article = mockArticles.find(a => a.id === articleId)
  const related = mockArticles.filter(a => a.id !== articleId).slice(0, 3)

  if (!article) {
    return (
      <div className="detail">
        <div className="home__header">
          <div className="brand">NewsPulse</div>
          <NavLinks categories={categories} />
          <div className="auth-links">
            <Link to="/login" className="auth-links__link">Войти</Link>
            <Link to="/register" className="auth-links__button">Регистрация</Link>
          </div>
        </div>
        <div className="detail__header">
          <Link to="/" className="detail__back">← На главную</Link>
        </div>
        <h2>Новость не найдена</h2>
        <p>Проверьте ссылку или вернитесь на главную страницу.</p>
      </div>
    )
  }

  return (
    <div className="detail">
      <div className="home__header">
        <div className="brand">NewsPulse</div>
        <NavLinks categories={categories} />
        <div className="auth-links">
          <Link to="/login" className="auth-links__link">Войти</Link>
          <Link to="/register" className="auth-links__button">Регистрация</Link>
        </div>
      </div>

      {/* Breadcrumbs */}
      <div className="crumbs">
        <Link to="/" className="crumbs__link">Главная</Link>
        <span className="crumbs__sep">/</span>
        <Link to="/" className="crumbs__link">{article.category}</Link>
        <span className="crumbs__sep">/</span>
        <span className="crumbs__current">{article.title}</span>
      </div>

      {/* Hero */}
      <div className="detail-hero">
        <div className="detail-hero__media" style={{ backgroundImage: `url(${article.image})` }} />
        <div className="detail-hero__meta">
          <span className="badge">{article.category}</span>
          <h1 className="detail__title">{article.title}</h1>
          <p className="lead">{article.summary}</p>
          <div className="meta">{article.time}</div>
        </div>
      </div>

      {/* Content grid */}
      <div className="detail-grid">
        <article className="detail-main">
          {/* Share bar */}
          <div className="share">
            <span className="share__label">Поделиться:</span>
            <a className="share__btn" href="#" aria-label="VK">VK</a>
            <a className="share__btn" href="#" aria-label="TG">TG</a>
            <a className="share__btn" href="#" aria-label="OK">OK</a>
            <a className="share__btn" href="#" aria-label="FB">FB</a>
          </div>

          <div className="detail__content">
            <h2>Что произошло</h2>
            <p>
              Краткий разбор ключевых фактов и контекста. Объясняем, почему это важно
              и как событие влияет на участников рынка и общество.
            </p>

            <blockquote className="quote">
              «Своевременные решения сегодня формируют устойчивость завтра.»
            </blockquote>

            <h2>Подробности и реакция</h2>
            <p>
              Аналитика, реакция экспертов и участников событий. Указываем источники,
              приводим сравнения с предыдущими случаями и показываем динамику.
            </p>
            <ul>
              <li>Факт 1: ключевая метрика изменилась на X%.</li>
              <li>Факт 2: регуляторы анонсировали шаги по Y.</li>
              <li>Факт 3: участники рынка ожидают Z в ближайшие недели.</li>
            </ul>

            <h2>Что это значит для вас</h2>
            <p>
              Практические выводы и возможные сценарии. Советы, на что обратить внимание
              и как следить за развитием истории.
            </p>
          </div>
        </article>

        <aside className="detail-side">
          <div className="side-box">
            <h3 className="side-box__title">Темы</h3>
            <TagList categories={categories} />
          </div>

          <div className="side-box">
            <h3 className="side-box__title">Читайте также</h3>
            <RelatedList related={related} />
          </div>
        </aside>
      </div>
    </div>
  )
}
