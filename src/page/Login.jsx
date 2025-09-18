import React from 'react'
import { Link } from 'react-router-dom'
import './Auth.css'

export default function Login() {
  function handleSubmit(e) {
    e.preventDefault()
    // demo submit
    alert('Вход выполнен (демо)')
  }

  return (
    <div className="auth">
      <div className="auth__card">
        <div className="auth__top">
          <Link to="/" className="auth__back">← На главную</Link>
        </div>
        <h1 className="auth__title">Вход</h1>
        <form className="auth__form" onSubmit={handleSubmit}>
          <label className="auth__label">Email</label>
          <input className="input" type="email" placeholder="you@example.com" required />

          <label className="auth__label">Пароль</label>
          <input className="input" type="password" placeholder="••••••••" required />

          <button className="button" type="submit">Войти</button>
        </form>
        <div className="auth__alt">
          Нет аккаунта? <Link to="/register">Зарегистрируйтесь</Link>
        </div>
      </div>
    </div>
  )
}
