import React, { useState, type SubmitEvent } from 'react'
import { Link } from 'react-router'
import type { SignUpData } from '../types'

const API_URL = 'https://studapi.teachmeskills.by/auth/users/'

export function SignUp() {
    const [username, setUsername] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [rePassword, setRePassword] = useState('')
    const [message, setMessage] = useState('')
    const [error, setError] = useState(false)
    const [loading, setLoading] = useState(false)

    async function onRegister(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault()
        setMessage('')
        setError(false)
        if (password !== rePassword) {
            setError(true)
            setMessage('Пароли должны совпадать')
            return
        }
        const body: SignUpData = {
            username,
            email,
            password,
            re_password: rePassword,
        }
        setLoading(true)

        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify(body),
            })

            const data = await response.json()

            if (!response.ok) {
                setError(true);
                // Список полей которые мы хотим проверить
                const errorKeys = ['email', 'username', 'password', 're_password'];
                // Ищем ключ, у которого есть сообщение об ошибке
                const firstKeyError = errorKeys.find(key => data[key] && data[key][0]);
                // Определяем итоговое сообщение
                const finalMessage = firstKeyError
                    ? data[firstKeyError][0] // Сообщение из поля
                    : (data.detail || 'Регистрация не прошла. Попробуйте ещё раз.'); 
                setMessage(finalMessage);
                return;
            }
            setMessage('Check your email. Open Activation page and paste the link from the letter.');
            setUsername('')
            setEmail('')
            setPassword('')
            setRePassword('')
        } catch {
            setError(true)
            setMessage('Проверьте соединение с интернетом.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="row justify-content-center">
            <div className="col-12 col-md-8 col-lg-5">
                <h1 className="h4 mb-3">Sign up</h1>

                {message && (
                    <div className={error ? 'alert alert-danger' : 'alert alert-success'} role="alert">
                        {message}
                    </div>
                )}

                <form onSubmit={onRegister}>
                    <div className="mb-3">
                        <label className="form-label" htmlFor="reg-username">
                            Username
                        </label>
                        <input
                            id="reg-username"
                            className="form-control"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                            disabled={loading}
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label" htmlFor="reg-email">
                            Email
                        </label>
                        <input
                            id="reg-email" type="email"
                            className="form-control"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)} required
                            disabled={loading}
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label" htmlFor="reg-pass">
                            Password
                        </label>
                        <input
                            id="reg-pass" type="password"
                            className="form-control"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required minLength={8}
                            disabled={loading}
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label" htmlFor="reg-pass2">
                            Repeat password
                        </label>
                        <input
                            id="reg-pass2" type="password"
                            className="form-control" value={rePassword}
                            onChange={(e) => setRePassword(e.target.value)}
                            required minLength={8}
                            disabled={loading}
                        />
                    </div>
                    <button type="submit" className="btn btn-primary w-100" disabled={loading}>
                        {loading ? 'Please wait...' : 'Sign up'}
                    </button>
                </form>

                <p className="mt-3 small text-muted">
                    <Link to="/activate">Email activation</Link> |    <Link to="/">Home</Link>
                </p>
            </div>
        </div>
    )
}
export default SignUp