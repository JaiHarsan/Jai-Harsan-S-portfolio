import { useState } from 'react'
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react'
import { MagneticButton } from './MagneticButton'

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

export function ContactForm() {
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [statusMessage, setStatusMessage] = useState('')

  const formEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT

  const validate = () => {
    const nextErrors = {}
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.'
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (!form.subject.trim()) nextErrors.subject = 'Please enter a subject.'
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).'
    }
    return nextErrors
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
    if (status === 'error' || status === 'success') {
      setStatus('idle')
      setStatusMessage('')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    if (!formEndpoint) {
      setStatus('error')
      setStatusMessage(
        'Contact form delivery is not configured yet (missing VITE_FORMSPREE_ENDPOINT). Please connect via LinkedIn or GitHub in the meantime.'
      )
      return
    }

    setStatus('loading')
    setStatusMessage('')

    try {
      const response = await fetch(formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(form),
      })

      if (!response.ok) {
        throw new Error('Failed to send message')
      }

      setStatus('success')
      setStatusMessage('Thank you for reaching out! Your message has been sent.')
      setForm(INITIAL_FORM)
    } catch {
      setStatus('error')
      setStatusMessage(
        'Unable to send your message right now. Please try again later or reach out via LinkedIn.'
      )
    }
  }

  const inputBaseClass =
    'w-full rounded-xl border border-[#26364D] bg-[#0B1120]/80 px-4 py-3 text-sm text-[#F8FAFC] placeholder-[#64748B] transition-colors focus:border-[#3B82F6] focus:outline-none'

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-1.5 block text-xs font-medium text-[#94A3B8]">
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            placeholder="Your name"
            aria-invalid={Boolean(errors.name)}
            className={`${inputBaseClass} ${errors.name ? 'border-red-500/70' : ''}`}
          />
          {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="contact-email" className="mb-1.5 block text-xs font-medium text-[#94A3B8]">
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            className={`${inputBaseClass} ${errors.email ? 'border-red-500/70' : ''}`}
          />
          {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-medium text-[#94A3B8]">
          Subject
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          value={form.subject}
          onChange={handleChange}
          placeholder="Internship opportunity, collaboration, or question"
          aria-invalid={Boolean(errors.subject)}
          className={`${inputBaseClass} ${errors.subject ? 'border-red-500/70' : ''}`}
        />
        {errors.subject && <p className="mt-1 text-xs text-red-400">{errors.subject}</p>}
      </div>

      <div>
        <label htmlFor="contact-message" className="mb-1.5 block text-xs font-medium text-[#94A3B8]">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          value={form.message}
          onChange={handleChange}
          placeholder="Tell me about what you're working on..."
          aria-invalid={Boolean(errors.message)}
          className={`${inputBaseClass} resize-none ${errors.message ? 'border-red-500/70' : ''}`}
        />
        {errors.message && <p className="mt-1 text-xs text-red-400">{errors.message}</p>}
      </div>

      {status === 'success' && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3.5 text-sm text-emerald-300"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{statusMessage}</span>
        </div>
      )}

      {status === 'error' && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-amber-500/40 bg-amber-500/10 p-3.5 text-sm text-amber-200"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{statusMessage}</span>
        </div>
      )}

      <MagneticButton maxOffset={6} className="w-full sm:w-auto">
        <button
          type="submit"
          disabled={status === 'loading'}
          data-cursor="button"
          className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent-gradient px-6 py-3.5 text-sm font-semibold text-[#F8FAFC] shadow-lg shadow-[#3B82F6]/20 transition-all duration-200 hover:brightness-110 disabled:opacity-60 sm:w-auto"
        >
          {status === 'loading' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <span>Send Message</span>
              <Send className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </>
          )}
        </button>
      </MagneticButton>
    </form>
  )
}
