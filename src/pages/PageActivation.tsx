import React from 'react'
import { useParams } from 'react-router'
import Activation from '../components/Activation'
import ActivationLinkParser from '../components/ActivationLinkParser'

export function PageActivation() {
  const { uid, token } = useParams()

  if (uid && token) {
    return <Activation />
  }

  return <ActivationLinkParser />
}
