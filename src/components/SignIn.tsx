import React, { useEffect } from 'react'
import { Link, useNavigate } from 'react-router'
import { FormSignIn } from './FormSignIn'
import { resetSignIn } from '../redux/auth-slice'
import { useAppDispatch, useAppSelector } from '../redux/store'

export function SignIn() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const signInStatus = useAppSelector((state) => state.auth.signInStatus)
  const signInMessage = useAppSelector((state) => state.auth.signInMessage)

  useEffect(() => {
    return () => {
      dispatch(resetSignIn())
    }
  }, [dispatch])

  useEffect(() => {
    if (signInStatus === 'success') {
      navigate('/news')
    }
  }, [signInStatus, navigate])

  return (
    <div className="row justify-content-center">
      <div className="col-12 col-md-8 col-lg-5">
        <h1 className="h4 mb-3">Log in</h1>

        {signInMessage && (
          <div className="alert alert-danger" role="alert">
            {signInMessage}
          </div>
        )}

        <FormSignIn />

        <p className="mt-3 small text-muted">
          No account? <Link to="/signup">Sign up</Link> | <Link to="/">Home</Link>
        </p>
      </div>
    </div>
  )
}

export default SignIn
