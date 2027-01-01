import { useEffect, useRef, useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import emailjs from '@emailjs/browser'

const { VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY } = import.meta.env
const SUBJECT = "Contact from Dylan's v2 Portfolio"
const INBOX = 'khordylan2003@gmail.com'
const FLIGHT = { duration: 2, ease: [0.45, 0, 0.35, 1] } as const

const field =
  'mt-1.5 w-full rounded-md border border-muted/60 bg-card px-4 py-3 text-base text-fg transition-colors focus:border-accent'

export default function Contact() {
  const section = useRef<HTMLElement>(null)
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle')
  const [flight, setFlight] = useState('')
  const formHeight = useRef(0)
  const confirmation = useRef<HTMLParagraphElement>(null)

  // Follow the plane up to the message.
  useEffect(() => {
    if (status === 'sent') confirmation.current!.scrollIntoView({ block: 'center' })
  }, [status])

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const { name, email, message } = Object.fromEntries(new FormData(form)) as Record<string, string>
    setStatus('sending')
    try {
      await emailjs.send(
        VITE_EMAILJS_SERVICE_ID!,
        VITE_EMAILJS_TEMPLATE_ID!,
        { title: SUBJECT, subject: SUBJECT, name, email, message, to_email: INBOX },
        { publicKey: VITE_EMAILJS_PUBLIC_KEY },
      )
    } catch (error) {
      console.error('Contact form send failed', error)
      setStatus('failed')
      return
    }
    // From the send button, up and around to the globe overhead.
    const area = section.current!.getBoundingClientRect()
    const from = form.getBoundingClientRect()
    const [x, y] = [from.left - area.left + from.width / 2, from.bottom - area.top - 24]
    const swing = Math.min(area.width / 2 - 24, 460)
    setFlight(`M ${x} ${y} C ${x + swing} ${y - 40}, ${x + swing} ${y - 420}, ${x} ${Math.max(40, y - 640)}`)
    formHeight.current = form.offsetHeight
    setStatus('sent')
  }

  return (
    <section id="contact" ref={section} data-stage className="relative px-4 pb-16 pt-[40svh] sm:px-8">
      <div data-globe="contact" className="pointer-events-none absolute bottom-[calc(100%-34svh)] left-1/2 aspect-square w-[min(84svh,130vw)] -translate-x-1/2" />

      <div className="relative z-10 mx-auto max-w-lg">
        <h2 className="section-title">Let's talk</h2>
        <p className="mt-4 leading-relaxed text-muted">
          About a job, a project, or latte art. You can also reach me at{' '}
          <a href={`mailto:${INBOX}`} className="link">{INBOX}</a>.
        </p>

        {status === 'sent' ? (
          // As tall as the form was, so the page doesn't jump under the flight.
          <div className="mt-8" style={{ minHeight: formHeight.current }}>
            <p ref={confirmation} role="status" className="border-l-2 border-accent py-2 pl-5 font-display text-3xl font-semibold leading-tight">
              Message sent. I'll get back to you soon.
            </p>
          </div>
        ) : (
          <form onSubmit={submit} className="mt-8 space-y-5">
            <label className="block text-sm">
              Name
              <input name="name" required autoComplete="name" className={field} />
            </label>
            <label className="block text-sm">
              Email
              <input name="email" type="email" required autoComplete="email" className={field} />
            </label>
            <label className="block text-sm">
              Message
              <textarea name="message" required rows={5} className={`${field} resize-y`} />
            </label>
            <button type="submit" disabled={status === 'sending'} className="btn-primary w-full disabled:opacity-60">
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>
            {status === 'failed' && (
              <p role="alert" className="text-sm leading-relaxed">
                That didn't send. Your message is still here, so you can try again or email me at the address above.
              </p>
            )}
          </form>
        )}
      </div>

      <AnimatePresence>
        {flight && (
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0 z-20 text-accent motion-reduce:hidden"
            animate={{ opacity: [1, 1, 0] }}
            transition={{ duration: 2.5, times: [0, 0.8, 1] }}
            onAnimationComplete={() => setFlight('')}
          >
            <svg className="absolute inset-0 h-full w-full">
              <motion.path d={flight} fill="none" stroke="currentColor" strokeWidth="2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={FLIGHT} />
            </svg>
            <motion.svg
              viewBox="0 0 24 24"
              className="absolute left-0 top-0 h-7 w-7 text-fg"
              style={{ offsetPath: `path("${flight}")`, offsetRotate: 'auto' }}
              initial={{ offsetDistance: '0%' }}
              animate={{ offsetDistance: '100%' }}
              transition={FLIGHT}
            >
              <path d="M23 12 2 3l4 9-4 9z" fill="currentColor" />
            </motion.svg>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
