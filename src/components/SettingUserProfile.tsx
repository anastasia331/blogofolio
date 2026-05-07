import React, { useState, ChangeEvent } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { RootState } from '../redux/store'
import { updateUser } from '../redux/user-slice'

export function SettingUserProfile() {
    const currentUser = useSelector((state: RootState) => state.user.currentUser)
    const dispatch = useDispatch()

    const [name, setName] = useState(currentUser?.name ?? '')
    const [status, setStatus] = useState(currentUser?.status ?? '')
    const [info, setInfo] = useState(currentUser?.info ?? '')
    const [avatarUrl, setAvatarUrl] = useState(currentUser?.avatarUrl ?? '')

    const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) return

        if (!file.type.startsWith('image/')) {
            alert('Можно загружать только изображения')
            return
        }

        const maxBytes = 1_500_000
        if (file.size > maxBytes) {
            alert('Файл слишком большой')
            return
        }

        const reader = new FileReader()
        reader.onload = () => {
            const dataUrl = reader.result
            if (typeof dataUrl === 'string') setAvatarUrl(dataUrl)
        }
        reader.onerror = () => alert('Не удалось прочитать файл')
        reader.readAsDataURL(file)
    }

    const handleSave = () => {
        if (!name.trim()) {
            alert('Введите имя')
            return
        }

        dispatch(
            updateUser({
                name,
                status,
                info,
                avatarUrl,
            })
        )
        alert('Данные сохранены!')
    }

    return (
        <div className="container py-4">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="card shadow-sm p-4">
                        <h4 className="mb-4 text-center">Настройки профиля</h4>

                        <div className="text-center mb-4">
                            <div
                                className="rounded-circle bg-light d-inline-flex align-items-center justify-content-center overflow-hidden"
                                style={{
                                    width: '120px',
                                    height: '120px',
                                    border: '2px solid #dee2e6',
                                    cursor: 'pointer'
                                }}
                            >
                                {avatarUrl ? (
                                    <img
                                        src={avatarUrl}
                                        alt="User profile"
                                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                    />
                                ) : (
                                    <span className="text-secondary" style={{ fontSize: '2rem' }}>
                                        {name ? name[0].toUpperCase() : 'U'}
                                    </span>
                                )}
                            </div>
                        </div>

                        <div className="mb-3">
                            <label className="form-label small fw-bold">Фото профиля</label>
                            <input
                                type="file"
                                className="form-control form-control-sm"
                                accept="image/*"
                                onChange={handleFileChange}
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label small fw-bold">Имя пользователя</label>
                            <input
                                className="form-control"
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label small fw-bold">Статус</label>
                            <input
                                className="form-control"
                                placeholder="Краткое описание"
                                value={status}
                                onChange={(e) => setStatus(e.target.value)}
                            />
                        </div>
                        <div className="mb-3">
                            <label className="form-label small fw-bold">О себе</label>
                            <textarea
                                className="form-control"
                                rows={4}
                                value={info}
                                onChange={(e) => setInfo(e.target.value)}
                            />
                        </div>

                        <button className="btn btn-primary w-100 py-2" onClick={handleSave}>
                            Сохранить изменения
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}