import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import styles from './Navbar.module.css'

export default function Navbar() {
  const { currentUser, logout } = useApp()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/')
  }

  return (
    <nav className={styles.nav}>
      <Link to="/" className={styles.logo}>
        💈 <span>BarberShop</span>
      </Link>

      <div className={styles.links}>
        {currentUser ? (
          <>
            <Link to="/">Главная</Link>
            <Link to="/booking">✂️ Записаться</Link>
            <Link to="/mybookings">📋 Мои записи</Link>
            <span className={styles.user}>👤 {currentUser.name}</span>
            <button className={styles.btnLogout} onClick={handleLogout}>Выйти</button>
          </>
        ) : (
          <>
            <Link to="/">Главная</Link>
            <Link to="/login" className={styles.btnLogin}>Войти</Link>
            <Link to="/register" className={styles.btnRegister}>Регистрация</Link>
          </>
        )}
      </div>
    </nav>
  )
}
