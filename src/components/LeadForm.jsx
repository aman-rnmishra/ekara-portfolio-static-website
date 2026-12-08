import { useState } from 'react'
import { EMAIL, WHATSAPP_TEXT } from '../content'

const ROLES = ['Business owner', 'CA or accountant', 'Investor', 'Other']

const empty = {
  name: '',
  company: '',
  role: '',
  phone: '',
  email: '',
  erp: '',
  message: '',
  website: '',
}

export default function LeadForm() {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [note, setNote] = useState('')

  function onChange(e) {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
  }

  function validate() {
    const next = {}
    if (!values.name.trim()) next.name = 'Enter your name.'
    if (!values.company.trim()) next.company = 'Enter your company.'
    if (!values.role) next.role = 'Choose a role.'
    if (!values.phone.trim() || values.phone.replace(/\D/g, '').length < 10) next.phone = 'Enter a WhatsApp number.'
    if (!values.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = 'Enter a valid email.'
    if (!values.erp.trim()) next.erp = 'Tell us which ERP or accounting software you use.'
    return next
  }

  async function onSubmit(e) {
    e.preventDefault()
    if (values.website) return
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length) return

    const payload = {
      name: values.name.trim(),
      company: values.company.trim(),
      role: values.role,
      phone: values.phone.trim(),
      email: values.email.trim(),
      erp: values.erp.trim(),
      message: values.message.trim(),
      subject: WHATSAPP_TEXT,
    }

    const endpoint = import.meta.env.VITE_FORM_ENDPOINT
    if (endpoint) {
      setStatus('sending')
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
        })
        if (!res.ok) throw new Error('Request failed')
        setStatus('success')
        setValues(empty)
      } catch {
        setStatus('error')
        setNote('The form could not be sent. Email us and we will pick it up.')
      }
      return
    }

    const body = [
      `Name: ${payload.name}`,
      `Company: ${payload.company}`,
      `Role: ${payload.role}`,
      `Phone: ${payload.phone}`,
      `Email: ${payload.email}`,
      `ERP or accounting software: ${payload.erp}`,
      `Message: ${payload.message || '—'}`,
    ].join('\n')
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(WHATSAPP_TEXT)}&body=${encodeURIComponent(body)}`
    setStatus('mailto')
  }

  if (status === 'success' || status === 'mailto') {
    return (
      <div className="form-success" id="book" role="status">
        {status === 'mailto' ? (
          <p>Your email app will open. Send the message to complete your request.</p>
        ) : (
          <>
            <h2>Request noted</h2>
            <p>Thank you. We will write back to arrange a 30-minute live view.</p>
          </>
        )}
      </div>
    )
  }

  return (
    <form className="lead-form" id="book" onSubmit={onSubmit} noValidate>
      <p className="lead-form__honeypot">
        <label htmlFor="website">Company website</label>
        <input id="website" tabIndex={-1} autoComplete="off" name="website" value={values.website} onChange={onChange} aria-hidden="true" />
      </p>
      <Field label="Name" name="name" value={values.name} onChange={onChange} error={errors.name} required />
      <Field label="Company" name="company" value={values.company} onChange={onChange} error={errors.company} required />
      <div className="field">
        <label htmlFor="role">Role</label>
        <select id="role" name="role" value={values.role} onChange={onChange} required aria-invalid={!!errors.role}>
          <option value="">Select a role</option>
          {ROLES.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
        {errors.role && <p className="field__error">{errors.role}</p>}
      </div>
      <Field label="Phone (WhatsApp)" name="phone" type="tel" value={values.phone} onChange={onChange} error={errors.phone} required />
      <Field label="Email" name="email" type="email" value={values.email} onChange={onChange} error={errors.email} required />
      <Field
        label="ERP or accounting software used"
        name="erp"
        value={values.erp}
        onChange={onChange}
        error={errors.erp}
        required
      />
      <div className="field">
        <label htmlFor="message">Message (optional)</label>
        <textarea id="message" name="message" rows="4" value={values.message} onChange={onChange} />
      </div>
      {status === 'error' && (
        <p className="field__error" role="alert">
          {note}
        </p>
      )}
      <button className="btn btn--primary" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Book a 30-minute live view'}
      </button>
    </form>
  )
}

function Field({ label, name, type = 'text', value, onChange, error, required }) {
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <input id={name} name={name} type={type} value={value} onChange={onChange} required={required} aria-invalid={!!error} />
      {error && <p className="field__error">{error}</p>}
    </div>
  )
}
