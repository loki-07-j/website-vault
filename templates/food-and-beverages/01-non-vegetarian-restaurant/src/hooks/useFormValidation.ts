import { useState, useCallback } from 'react'
import { sanitizeText, isValidEmail, isValidPhone } from '@/utils/sanitize'

type ValidationRules = {
  required?: boolean
  minLength?: number
  maxLength?: number
  email?: boolean
  phone?: boolean
  pattern?: RegExp
}

type FieldConfig = Record<string, ValidationRules>
type Errors = Record<string, string>
type Values = Record<string, string>

export function useFormValidation(config: FieldConfig) {
  const [values, setValues]       = useState<Values>({})
  const [errors, setErrors]       = useState<Errors>({})
  const [touched, setTouched]     = useState<Record<string, boolean>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const validate = useCallback(
    (fieldName: string, value: string): string => {
      const rules = config[fieldName]
      if (!rules) return ''
      const clean = sanitizeText(value)

      if (rules.required && !clean) return 'This field is required.'
      if (rules.email && !isValidEmail(clean)) return 'Please enter a valid email address.'
      if (rules.phone && clean && !isValidPhone(clean)) return 'Please enter a valid phone number.'
      if (rules.minLength && clean.length < rules.minLength)
        return `Minimum ${rules.minLength} characters required.`
      if (rules.maxLength && clean.length > rules.maxLength)
        return `Maximum ${rules.maxLength} characters allowed.`
      if (rules.pattern && !rules.pattern.test(clean)) return 'Please enter a valid value.'
      return ''
    },
    [config],
  )

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const { name, value } = e.target
      const clean = sanitizeText(value)
      setValues((prev) => ({ ...prev, [name]: clean }))
      if (touched[name]) {
        setErrors((prev) => ({ ...prev, [name]: validate(name, clean) }))
      }
    },
    [touched, validate],
  )

  const handleBlur = useCallback(
    (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const { name, value } = e.target
      setTouched((prev) => ({ ...prev, [name]: true }))
      setErrors((prev) => ({ ...prev, [name]: validate(name, value) }))
    },
    [validate],
  )

  const validateAll = useCallback((): boolean => {
    const newErrors: Errors = {}
    let valid = true
    Object.keys(config).forEach((name) => {
      const err = validate(name, values[name] ?? '')
      if (err) { newErrors[name] = err; valid = false }
    })
    setErrors(newErrors)
    setTouched(Object.fromEntries(Object.keys(config).map((k) => [k, true])))
    return valid
  }, [config, validate, values])

  const reset = useCallback(() => {
    setValues({})
    setErrors({})
    setTouched({})
    setSubmitStatus('idle')
  }, [])

  return {
    values,
    errors,
    touched,
    isSubmitting,
    submitStatus,
    handleChange,
    handleBlur,
    validateAll,
    setIsSubmitting,
    setSubmitStatus,
    reset,
  }
}
