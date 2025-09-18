import React from 'react'
import "./HomePage.css"
import {mockArticles,categories} from "../MockData/data";
import NavLinks from "../components/NavLinks";
import ArticleList from "../components/ArticleList";
import TagList from "../components/TagList";
import { Link } from 'react-router-dom'

function HomePage() {
  const [featured, ...latest] = mockArticles

  return (
    <div className="home">
      <header className="home__header">
        <div className="brand">NewsPulse</div>
        <NavLinks categories={categories} />
        <div className="auth-links">
          <Link to="/login" className="auth-links__link">Войти</Link>
          <Link to="/register" className="auth-links__button">Регистрация</Link>
        </div>
      </header>

      <section className="hero">
        <Link to={`/news/${featured.id}`} className="hero__link">
          <div className="hero__image" style={{ backgroundImage: `url(${featured.image})` }} />
          <div className="hero__content">
            <span className="badge">{featured.category}</span>
            <h1 className="hero__title">{featured.title}</h1>
            <p className="hero__summary">{featured.summary}</p>
            <div className="meta">{featured.time}</div>
          </div>
        </Link>
      </section>

      <section className="grid">
        <div className="grid__main">
          <h2 className="section__title">Последние новости</h2>
          <ArticleList articles={latest} />
        </div>

        <aside className="grid__side">
          <h3 className="section__title">Темы</h3>
          <TagList categories={categories} />

          <h3 className="section__title" style={{ marginTop: 24 }}>Подписка</h3>
          <form className="subscribe" onSubmit={(e) => e.preventDefault()}>
            <input className="input" placeholder="Ваш email" />
            <button className="button">Подписаться</button>
          </form>
        </aside>
      </section>

      <footer className="home__footer">
        <span>© {new Date().getFullYear()} NewsPulse</span>
        <a href="#" className="footer__link">Политика конфиденциальности</a>
      </footer>
    </div>
  )
}

export default HomePage