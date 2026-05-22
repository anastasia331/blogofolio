import React, { useEffect } from 'react'
import { Link, useParams } from 'react-router'
import { activate } from '../redux/auth-slice'
import { useAppDispatch, useAppSelector } from '../redux/store'
import type { ActivationData } from '../types'

export function Activation() {
  const { uid, token } = useParams()
  const dispatch = useAppDispatch()
  const activationMessage = useAppSelector((state) => state.auth.activationMessage)

  useEffect(() => {
    if (!uid || !token) {
      return
    }

    const data: ActivationData = {
      uid,
      token,
    }

    dispatch(activate(data))
  }, [uid, token, dispatch])

  return (
    <>
      <h1 className="h4 mb-3">Activation</h1>
      <div className="border rounded p-3 mb-3">
        <p className="mb-2">Processing your activation...</p>
        {activationMessage && <p className="mb-0">{activationMessage}</p>}
      </div>
      <Link to="/">Home</Link>
    </>
  )
}

export default Activation
