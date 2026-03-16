import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { SERVICES, MASTERS } from '../data/constants'
import styles from './HomePage.module.css'

const HERO_EMOJI = '💈'
const HERO_TAG   = 'Премиум Барбершоп'
const HERO_LINE1 = 'Твой стиль —'
const HERO_LINE2 = 'наше мастерство'
const HERO_SUB   = 'Опытные мастера, премиальные инструменты и атмосфера\nнастоящего мужского клуба.'
const HERO_CTA   = 'Записаться онлайн'

function ServiceCard({ svc, onBook }) {
  return (
    <div className={styles.svcCard} onClick={onBook}>
      <div className={styles.svcIcon}>{svc.icon}</div>
      <div className={styles.svcName}>{svc.name}</div>
      <div className={styles.svcDur}>⏱ {svc.duration}</div>
      <div className={styles.svcPrice}>{svc.price}</div>
    </div>
  )
}

function MasterCard({ master }) {
  return (
    <div className={styles.mstCard}>
      <div className={styles.mstIcon}>{master.icon}</div>
      <div className={styles.mstName}>{master.name}</div>
      <div className={styles.mstSpec}>{master.spec}</div>
      <div className={styles.mstExp}>🥇 Опыт: {master.exp}</div>
    </div>
  )
}

export default function HomePage() {
  const { currentUser } = useApp()
  const navigate = useNavigate()

  const handleBook = () => navigate(currentUser ? '/booking' : '/register')

  return (
    <div>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroEmoji}>{HERO_EMOJI}</div>
        <p className={styles.heroTag}>{HERO_TAG}</p>
        <h1 className={styles.heroTitle}>
          {HERO_LINE1}<br />
          <span className={styles.gold}>{HERO_LINE2}</span>
        </h1>
        <p className={styles.heroSub}>{HERO_SUB}</p>
        <button className={styles.heroBtn} onClick={handleBook}>{HERO_CTA}</button>
      </section>

      {/* Services */}
      <section className={styles.sectionServices}>
        <p className={styles.sectionLabel}>Что мы предлагаем</p>
        <h2 className={styles.sectionTitle}>Наши услуги</h2>
        <div className={styles.servicesGrid}>
          {SERVICES.map(svc => (
            <ServiceCard key={svc.id} svc={svc} onBook={handleBook} />
          ))}
        </div>
      </section>

      {/* Masters */}
      <section className={styles.sectionMasters}>
        <p className={styles.sectionLabel}>Профессионалы</p>
        <h2 className={styles.sectionTitleWhite}>Наши мастера</h2>
        <div className={styles.mastersGrid}>
          {MASTERS.map(m => (
            <MasterCard key={m.id} master={m} />
          ))}
        </div>
      </section>
    </div>
  )
}
