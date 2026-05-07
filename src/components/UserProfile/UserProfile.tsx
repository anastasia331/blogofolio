import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import type { RootState } from '../../redux/store'
import styles from './UserProfile.module.css'

export const UserProfile: React.FC = () => {
    const currentUser = useSelector((state: RootState) => state.user.currentUser)
    const name = currentUser?.name || 'Имя пользователя'
    const status = currentUser?.status || 'Статус'
    const info = currentUser?.info ||'Краткое описание о вас'
    const [avatarBroken, setAvatarBroken] = useState(false)

    useEffect(() => {
        setAvatarBroken(false)
    }, [currentUser?.avatarUrl])

    const avatarUrl = currentUser?.avatarUrl
    const showAvatar = Boolean(avatarUrl) && !avatarBroken

    return (
        <div className={styles.wrapper}>
            <header className={styles.header}>
                <div className={styles.avatar}>
                    {showAvatar && avatarUrl ? (
                        <img
                            src={avatarUrl}
                            alt={name}
                            className={styles.avatarImage}
                            onError={() => setAvatarBroken(true)}
                        />
                    ) : (
                        <span className={styles.avatarPlaceholder}>{name.charAt(0).toUpperCase()}</span>
                    )}
                </div>
                <div className={styles.headerInfo}>
                    <h1 className={styles.nameTitle}>{name}</h1>
                    <div className={styles.statusBadge}>{status}</div>
                </div>
            </header>

            <section className={styles.aboutSection}>
                <h2 className={styles.sectionTitle}>О себе</h2>
                <p className={styles.aboutText}>{info}</p>
            </section>
        </div>
    )
}