import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import HomePage from './page/HomePage'
import NewsDetail from './page/NewsDetail'
import Login from './page/Login'
import Register from './page/Register'

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/news/:id" element={<NewsDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </BrowserRouter>
    </>

  )
}

export default App
