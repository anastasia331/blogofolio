import React from 'react'

type FormFieldProps = {
  id: string
  label: string
  type: string
  value: string
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void
}

export function FormField({ id, label, type, value, onChange }: FormFieldProps) {
  return (
    <div className="mb-3">
      <label className="form-label" htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        type={type}
        className="form-control"
        value={value}
        onChange={onChange}
        required
      />
    </div>
  )
}
