import { useState } from 'react'
import { FormField } from './FormField'
import { useAppDispatch } from '../redux/store'
import { signIn } from '../redux/auth-slice'

export function FormSignIn(): React.ReactNode {
  const dispatch = useAppDispatch()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const handleChangeEmail = (event: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(event.target.value)
  }
  const handleChangePassword = (event: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(event.target.value)
  }
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    dispatch(signIn({ email, password }))
    setEmail('')
    setPassword('')
  }

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <FormField
          id="email"
          label="Email address"
          type="email"
          value={email}
          onChange={handleChangeEmail}
        />
      </div>
      <div className="mt-2">
        <FormField
          id="password"
          label="Password"
          type="password"
          value={password}
          onChange={handleChangePassword}
        />
      </div>

      <button type="submit" className="btn btn-primary mt-3 w-100">
        Submit
      </button>
    </form>
  )
}
