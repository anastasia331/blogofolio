import React from 'react'
import type { FormFieldProps } from '../types'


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
