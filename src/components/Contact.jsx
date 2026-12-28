import { useRef, useState } from 'react'
import { Send, Loader2, CheckCircle2, AlertCircle, RotateCcw, MapPin, Mail } from 'lucide-react'
import { links } from '../data'
import Section, { Reveal } from './Section'
import { Socials } from './Hero'

const INITIAL_VALUES = {
  name: '',
  email: '',
  subject: '',
  message: '',
  _gotcha: '',
}

const MAX_MESSAGE_LENGTH = 1000
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/** Validate a single contact form field and return an error message or empty string. */
function validateField(field, value) {
  const trimmed = value.trim()

  switch (field) {
    case 'name':
      if (!trimmed) return 'Full name is required.'
      if (trimmed.length < 2) return 'Please enter at least 2 characters.'
      return ''
    case 'email':
      if (!trimmed) return 'Email address is required.'
      if (!EMAIL_REGEX.test(trimmed)) return 'Please enter a valid email address.'
      return ''
    case 'subject':
      if (!trimmed) return 'Subject is required.'
      if (trimmed.length < 3) return 'Subject must be at least 3 characters.'
      return ''
    case 'message':
      if (!trimmed) return 'Message is required.'
      if (trimmed.length < 10) return 'Message must be at least 10 characters.'
      if (value.length > MAX_MESSAGE_LENGTH) {
        return `Message must not exceed ${MAX_MESSAGE_LENGTH} characters.`
      }
      return ''
    default:
      return ''
  }
}

/** Validate all visible contact form fields and return an errors map. */
function validateAll(values) {
  return ['name', 'email', 'subject', 'message'].reduce((acc, key) => {
    const error = validateField(key, values[key])
    if (error) acc[key] = error
    return acc
  }, {})
}

export default function Contact() {
  const [values, setValues] = useState(INITIAL_VALUES)
  const [touched, setTouched] = useState({})
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // 'idle' | 'submitting' | 'success' | 'error'
  const [serverError, setServerError] = useState('')
  const formRef = useRef(null)

  const isSubmitting = status === 'submitting'
  const messageLength = values.message.length
  const nearLimit = messageLength >= Math.floor(MAX_MESSAGE_LENGTH * 0.9)

  const handleChange = (e) => {
    const { name, value } = e.target
    const nextValue =
      name === 'message' ? value.slice(0, MAX_MESSAGE_LENGTH) : value

    setValues((prev) => ({ ...prev, [name]: nextValue }))
    if (status === 'error') {
      setStatus('idle')
      setServerError('')
    }

    if (touched[name]) {
      const fieldError = validateField(name, nextValue)
      setErrors((prev) => {
        const next = { ...prev }
        if (fieldError) next[name] = fieldError
        else delete next[name]
        return next
      })
    }
  }

  const handleBlur = (e) => {
    const { name, value } = e.target
    if (name === '_gotcha') return
    setTouched((prev) => ({ ...prev, [name]: true }))
    const fieldError = validateField(name, value)
    setErrors((prev) => {
      const next = { ...prev }
      if (fieldError) next[name] = fieldError
      else delete next[name]
      return next
    })
  }

  const handleReset = () => {
    setValues(INITIAL_VALUES)
    setTouched({})
    setErrors({})
    setStatus('idle')
    setServerError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (isSubmitting) return

    // Honeypot check: silently ignore automated bot submissions
    if (values._gotcha) {
      setStatus('success')
      return
    }

    const nextTouched = { name: true, email: true, subject: true, message: true }
    const nextErrors = validateAll(values)
    setTouched(nextTouched)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      const firstInvalid = ['name', 'email', 'subject', 'message'].find(
        (key) => nextErrors[key]
      )
      formRef.current?.querySelector(`[name="${firstInvalid}"]`)?.focus()
      return
    }

    const formspreeId = (
      import.meta.env.VITE_FORMSPREE_ID ||
      links.formspreeId ||
      ''
    ).trim()

    if (!formspreeId) {
      setStatus('error')
      setServerError(
        'Formspree is not configured yet. Add your Formspree form ID to links.formspreeId in src/data.js or VITE_FORMSPREE_ID in .env.'
      )
      return
    }

    setStatus('submitting')
    setServerError('')

    try {
      const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
        }),
      })

      const data = await response.json().catch(() => ({}))

      if (!response.ok) {
        const apiMessage = Array.isArray(data?.errors)
          ? data.errors.map((err) => err.message).join(' ')
          : data?.error
        throw new Error(
          apiMessage || 'Unable to send your message right now. Please try again.'
        )
      }

      setStatus('success')
      setValues(INITIAL_VALUES)
      setTouched({})
      setErrors({})
    } catch (err) {
      setStatus('error')
      setServerError(
        err instanceof Error
          ? err.message
          : 'Network error. Please check your connection and try again.'
      )
    }
  }

  return (
    <Section id="contact" title="Let’s work together">
      <Reveal className="split contact-split">
        <div className="contact-info">
          <p className="lead">
            Have a project, role, or collaboration in mind?
          </p>
          <p className="muted contact-copy">
            I’m currently open to frontend development opportunities, freelance
            projects, and technical collaborations. Send a message and I’ll
            respond as soon as possible.
          </p>

          <div className="contact-meta">
            <div className="meta-item">
              <span className="meta-dot" aria-hidden="true" />
              <span>Available for new projects</span>
            </div>
            <div className="meta-item muted">
              <MapPin size={15} aria-hidden="true" />
              <span>Ethiopia · Remote worldwide</span>
            </div>
            {links.email && (
              <a className="meta-item meta-link" href={`mailto:${links.email}`}>
                <Mail size={15} aria-hidden="true" />
                <span>{links.email}</span>
              </a>
            )}
          </div>

          <Socials />
        </div>

        <div className="card contact-card">
          {status === 'success' ? (
            <div className="contact-success" role="status" aria-live="polite">
              <div className="success-badge" aria-hidden="true">
                <CheckCircle2 size={28} strokeWidth={1.6} />
              </div>
              <h3>Message sent successfully</h3>
              <p className="muted">
                Thank you for reaching out. Your message has been delivered and
                I’ll get back to you shortly.
              </p>
              <button
                type="button"
                className="btn"
                onClick={handleReset}
              >
                <RotateCcw size={15} aria-hidden="true" />
                Send another message
              </button>
            </div>
          ) : (
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="contact-form"
              noValidate
              aria-busy={isSubmitting}
            >
              <input
                type="text"
                name="_gotcha"
                value={values._gotcha}
                onChange={handleChange}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="honeypot"
              />

              <div className={`field ${errors.name ? 'has-error' : ''}`}>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder=" "
                  autoComplete="name"
                  value={values.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  disabled={isSubmitting}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  required
                />
                <label htmlFor="contact-name">Full Name</label>
                {errors.name && (
                  <p id="contact-name-error" className="field-error" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className={`field ${errors.email ? 'has-error' : ''}`}>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder=" "
                  autoComplete="email"
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  disabled={isSubmitting}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  required
                />
                <label htmlFor="contact-email">Email Address</label>
                {errors.email && (
                  <p id="contact-email-error" className="field-error" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className={`field full ${errors.subject ? 'has-error' : ''}`}>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder=" "
                  value={values.subject}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  disabled={isSubmitting}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={
                    errors.subject ? 'contact-subject-error' : undefined
                  }
                  required
                />
                <label htmlFor="contact-subject">Subject</label>
                {errors.subject && (
                  <p id="contact-subject-error" className="field-error" role="alert">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className={`field full ${errors.message ? 'has-error' : ''}`}>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  placeholder=" "
                  maxLength={MAX_MESSAGE_LENGTH}
                  value={values.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  disabled={isSubmitting}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message
                      ? 'contact-message-error contact-message-count'
                      : 'contact-message-count'
                  }
                  required
                />
                <label htmlFor="contact-message">Message</label>
                <div className="field-footer">
                  {errors.message ? (
                    <p
                      id="contact-message-error"
                      className="field-error"
                      role="alert"
                    >
                      {errors.message}
                    </p>
                  ) : (
                    <span />
                  )}
                  <span
                    id="contact-message-count"
                    className={`char-count ${nearLimit ? 'near-limit' : ''}`}
                    aria-live="polite"
                  >
                    {messageLength} / {MAX_MESSAGE_LENGTH}
                  </span>
                </div>
              </div>

              {status === 'error' && serverError && (
                <div className="form-banner full" role="alert">
                  <AlertCircle size={16} aria-hidden="true" />
                  <span>{serverError}</span>
                </div>
              )}

              <div className="form-actions full">
                <button
                  type="submit"
                  className="btn solid submit-btn"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={16} className="spin" aria-hidden="true" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={16} aria-hidden="true" />
                      Send Message
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </Reveal>
    </Section>
  )
}
