'use client'

import { useState, type FormEvent } from 'react'
import { useSearchParams } from 'next/navigation'
import { Check } from 'lucide-react'
import { buttonClasses } from '@/components/button-link'
import { Turnstile } from '@/components/turnstile'
import { products } from '@/lib/products'
import { enquiryEndpoint, turnstileSiteKey, whatsappLink } from '@/lib/site'
import { cn } from '@/lib/utils'

type Fields = { name: string; phone: string; email: string; product: string; message: string }
type Errors = Partial<Record<keyof Fields, string>>
type Status = 'idle' | 'submitting' | 'success' | 'error'

const GENERAL = 'General enquiry'
const CONSULTATION = 'Book a consultation'

function validate(f: Fields): Errors {
  const errors: Errors = {}
  if (f.name.trim().length < 2) errors.name = 'Please enter your full name.'
  const digits = f.phone.replace(/\D/g, '')
  if (!/^[+\d\s()-]+$/.test(f.phone.trim()) || digits.length < 8 || digits.length > 15)
    errors.phone = 'Please enter a valid phone number.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) errors.email = 'Please enter a valid email address.'
  if (f.message.trim().length < 10) errors.message = 'Please tell us a little more (at least 10 characters).'
  if (f.message.length > 2000) errors.message = 'Please keep your message under 2000 characters.'
  return errors
}

export function EnquiryForm() {
  const params = useSearchParams()
  const productParam = products.find((p) => p.slug === params.get('product'))
  const intent = params.get('intent')

  const initialProduct = productParam?.name ?? (intent === 'consultation' ? CONSULTATION : GENERAL)
  const initialMessage = productParam
    ? `I would like to know more about the ${productParam.name}.`
    : intent === 'consultation'
      ? 'I would like to book a consultation with the Scalvini team.'
      : ''

  const [fields, setFields] = useState<Fields>({ name: '', phone: '', email: '', product: initialProduct, message: initialMessage })
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [honeypot, setHoneypot] = useState('')
  const [token, setToken] = useState<string | null>(null)
  const [resetKey, setResetKey] = useState(0)
  const [captchaError, setCaptchaError] = useState(false)

  const update = (key: keyof Fields) => (e: { target: { value: string } }) => {
    setFields((f) => ({ ...f, [key]: e.target.value }))
    if (errors[key]) setErrors((err) => ({ ...err, [key]: undefined }))
  }

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const found = validate(fields)
    setErrors(found)
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0]
      document.getElementById(`enquiry-${first}`)?.focus()
      return
    }
    if (turnstileSiteKey && !token) {
      setCaptchaError(true)
      return
    }
    setStatus('submitting')
    try {
      const res = await fetch(enquiryEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...fields, company: honeypot, turnstileToken: token }),
      })
      const data = (await res.json().catch(() => null)) as { ok?: boolean } | null
      if (!res.ok || !data?.ok) throw new Error('Submission failed')
      setStatus('success')
    } catch {
      setStatus('error')
      // Turnstile tokens are single-use, so get a fresh one before the next attempt.
      setToken(null)
      setResetKey((k) => k + 1)
    }
  }

  if (status === 'success') {
    return (
      <div role="status" className="flex flex-col items-start gap-6 border border-border p-8 md:p-12">
        <span className="inline-flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <Check className="size-5" aria-hidden />
        </span>
        <h2 className="font-serif text-3xl font-light">Thank you, {fields.name.split(' ')[0]}.</h2>
        <p className="max-w-md leading-relaxed text-muted-foreground">
          Your enquiry has reached the Scalvini team. We will be in touch shortly on {fields.phone} or {fields.email}.
        </p>
      </div>
    )
  }

  const fallbackMessage = `Hello Scalvini, I'm ${fields.name || '...'}. Enquiry: ${fields.product}. ${fields.message}`

  return (
    <form noValidate onSubmit={onSubmit} className="flex flex-col gap-7" aria-describedby={status === 'error' ? 'enquiry-error' : undefined}>
      <div className="grid gap-7 sm:grid-cols-2">
        <Field id="name" label="Full name" error={errors.name} className="sm:col-span-2">
          <input id="enquiry-name" name="name" autoComplete="name" value={fields.name} onChange={update('name')} {...aria('name', errors)} className={inputClass} />
        </Field>
        <Field id="phone" label="Phone number" error={errors.phone}>
          <input id="enquiry-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" value={fields.phone} onChange={update('phone')} {...aria('phone', errors)} className={inputClass} />
        </Field>
        <Field id="email" label="Email address" error={errors.email}>
          <input id="enquiry-email" name="email" type="email" autoComplete="email" value={fields.email} onChange={update('email')} {...aria('email', errors)} className={inputClass} />
        </Field>
        <Field id="product" label="Product of interest" className="sm:col-span-2">
          <select id="enquiry-product" name="product" value={fields.product} onChange={update('product')} className={cn(inputClass, 'cursor-pointer')}>
            <option>{GENERAL}</option>
            <option>{CONSULTATION}</option>
            <optgroup label="Products">
              {products.map((p) => (
                <option key={p.slug}>{p.name}</option>
              ))}
            </optgroup>
          </select>
        </Field>
        <Field id="message" label="Message" error={errors.message} className="sm:col-span-2">
          <textarea id="enquiry-message" name="message" rows={5} value={fields.message} onChange={update('message')} {...aria('message', errors)} className={cn(inputClass, 'resize-y py-3')} />
        </Field>
      </div>

      <div aria-hidden className="absolute -left-[9999px] h-0 overflow-hidden">
        <label htmlFor="enquiry-company">Company</label>
        <input id="enquiry-company" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
      </div>
    
    {turnstileSiteKey && (
        <div className="flex flex-col gap-2">
          <Turnstile
            siteKey={turnstileSiteKey}
            resetKey={resetKey}
            onToken={(t) => {
              setToken(t)
              if (t) setCaptchaError(false)
            }}
          />
          {captchaError && (
            <p role="alert" className="text-sm text-destructive">
              Please complete the verification above.
            </p>
          )}
        </div>
      )}

      {status === 'error' && (
        <div id="enquiry-error" role="alert" className="border border-destructive/40 bg-destructive/5 p-5 text-sm leading-relaxed text-destructive">
          We couldn&apos;t send your enquiry just now. Please try again, or{' '}
          <a href={whatsappLink(fallbackMessage)} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">
            send it to us on WhatsApp
          </a>
          .
        </div>
      )}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" disabled={status === 'submitting'} className={buttonClasses('dark', 'sm:w-auto')}>
          {status === 'submitting' ? 'Sending…' : 'Send Enquiry'}
        </button>
        <p className="text-xs leading-relaxed text-muted-foreground">We reply within one business day.</p>
      </div>
    </form>
  )
}

const inputClass =
  'min-h-12 w-full border-0 border-b border-input bg-transparent px-0 text-base text-foreground transition-colors placeholder:text-muted-foreground focus:border-foreground focus:outline-none aria-[invalid=true]:border-destructive'

function aria(key: keyof Fields, errors: Errors) {
  return {
    'aria-invalid': errors[key] ? true : undefined,
    'aria-describedby': errors[key] ? `enquiry-${key}-error` : undefined,
    required: true,
  }
}

function Field({ id, label, error, className, children }: { id: string; label: string; error?: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <label htmlFor={`enquiry-${id}`} className="text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
        {label}
      </label>
      {children}
      {error && (
        <p id={`enquiry-${id}-error`} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}
