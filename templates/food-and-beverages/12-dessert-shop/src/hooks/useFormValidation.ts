import { useState } from 'react'
import { isEmail, isPhone, sanitize } from '../utils/sanitize'

type Rule = 'required' | 'email' | 'phone'
type Schema = Record<string, Rule[]>

export function useFormValidation<T extends Record<string, string>>(initial: T, schema: Schema) {
  const [values, setValues] = useState<T>(initial)
  const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({})
  const [submitted, setSubmitted] = useState(false)

  function set(name: keyof T, value: string) {
    setValues(v => ({ ...v, [name]: value }))
    if (errors[name]) setErrors(e => ({ ...e, [name]: undefined }))
  }

  function validate(): boolean {
    const next: Partial<Record<keyof T, string>> = {}
    for (const key in schema) {
      const val = sanitize(values[key] ?? '')
      for (const rule of schema[key]) {
        if (rule === 'required' && !val) next[key as keyof T] = 'This field is required'
        else if (rule === 'email' && val && !isEmail(val)) next[key as keyof T] = 'Enter a valid email'
        else if (rule === 'phone' && val && !isPhone(val)) next[key as keyof T] = 'Enter a valid phone number'
      }
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function reset() {
    setValues(initial)
    setErrors({})
    setSubmitted(false)
  }

  return { values, errors, submitted, setSubmitted, set, validate, reset }
}
