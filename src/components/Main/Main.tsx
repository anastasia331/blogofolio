import React from 'react'
import { Link } from 'react-router'
import { useSelector } from 'react-redux'
import type { RootState } from '../../redux/store'
import previewImg from '../../assets/i.webp'
import mainImg from '../../assets/i1.webp'
import styles from './Main.module.css'

const GUEST_IMAGES = [
  { src: mainImg, alt: 'Main illustration', label: 'Your feed' },
  { src: previewImg, alt: 'Feed preview', label: 'News cards' },
]

export const Main = () => {
  const isGuest = !useSelector((state: RootState) => state.auth.token)
  const userName = useSelector((state: RootState) => state.user.currentUser?.name)

  if (isGuest) {
    return (
      <div className={styles.page}>
        <section className={`${styles.hero} text-center`}>
          <span className={styles.badge}>Blogologo</span>
          <h1 className={styles.title}>Feed in two clicks</h1>
          <p className={styles.subtitle}>
            Sign up or log in to open the feed and profile. Use the buttons in the header.
          </p>
          <div className={styles.features}>
            <div className={styles.feature}>
              <span className={styles.featureIcon}>📰</span>
              Space & GNews articles
            </div>
            <div className={styles.feature}>
              <span className={styles.featureIcon}>👤</span>
              Personal profile
            </div>
            <div className={styles.feature}>
              <span className={styles.featureIcon}>⚡</span>
              Fast and simple
            </div>
          </div>
        </section>

        <div className={styles.gallery}>
          {GUEST_IMAGES.map((item, index) => (
            <div
              key={item.src}
              className={`${styles.imageCard} ${index === 1 ? styles.imageCardOffset : ''}`}
            >
              <img src={item.src} alt={item.alt} />
              <span className={styles.imageLabel}>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className={styles.page}>
      <section className={styles.welcome}>
        <h1 className={styles.welcomeTitle}>Welcome back, {userName}!</h1>
        <p className={styles.welcomeText}>Choose where you want to go next.</p>
      </section>

      <div className={styles.cards}>
        <Link to="/news" className={styles.card}>
          <div className={styles.cardIcon}>📰</div>
          <h2 className={styles.cardTitle}>News</h2>
          <p className={styles.cardText}>Read the latest articles from space and general news.</p>
        </Link>
        <Link to="/profile" className={styles.card}>
          <div className={styles.cardIcon}>👤</div>
          <h2 className={styles.cardTitle}>Profile</h2>
          <p className={styles.cardText}>View your photo, status and about section.</p>
        </Link>
        <Link to="/setting-profile" className={styles.card}>
          <div className={styles.cardIcon}>⚙️</div>
          <h2 className={styles.cardTitle}>Settings</h2>
          <p className={styles.cardText}>Edit your profile photo and personal info.</p>
        </Link>
      </div>
    </div>
  )
}
