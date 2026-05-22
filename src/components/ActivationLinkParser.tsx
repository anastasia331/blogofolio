import React, { useState } from 'react'
import { useNavigate } from 'react-router'

export function ActivationLinkParser() {
  const [link, setLink] = useState('')
  const navigate = useNavigate()

  const handleChangeLink = (event: React.ChangeEvent<HTMLInputElement>) => {
    setLink(event.target.value)
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const linkParts = link.split('activate')
    const path = '/activate' + linkParts[1]
    navigate(path)
  }

  return (
    <>
      <h1 className="h4 mb-3">Enter link</h1>
      <form onSubmit={handleSubmit}>
        <input
          id="link"
          type="text"
          className="form-control mb-3"
          value={link}
          onChange={handleChangeLink}
        />
        <button type="submit" className="btn btn-primary">
          OK
        </button>
      </form>
    </>
  )
}

export default ActivationLinkParser
