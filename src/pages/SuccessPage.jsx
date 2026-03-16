import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import styles from './SuccessPage.module.css'

export default function SuccessPage() {
  const { bookings } = useApp()
  const navigate     = useNavigate()
  const latest       = bookings[0]

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.icon}>🎉</div>
        <h2>Запись создана!</h2>
        {latest && (
          <>
            <p>{latest.service}</p>
            <p>Мастер: {latest.master}</p>
            <p>{latest.dateStr} в {latest.time}</p>
          </>
        )}
        <div className={styles.btns}>
          <button className={styles.btnMain} onClick={() => navigate('/mybookings')}>
            Мои записи
          </button>
          <button className={styles.btnSec} onClick={() => navigate('/booking')}>
            Записаться ещё
          </button>
        </div>
      </div>
    </div>
  )
}
