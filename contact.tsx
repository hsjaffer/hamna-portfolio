'use client'

import { useState } from 'react'
import { Check, Code2, Link2, Mail, MapPin, MessageCircle, Send } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'

const socials = [
  { icon: Code2, label: 'GitHub', href: 'https://github.com' },
  { icon: Link2, label: 'LinkedIn', href: 'https://linkedin.com' },
  { icon: MessageCircle, label: 'Twitter', href: 'https://twitter.com' },
]

export function Contact() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 4000)
    e.currentTarget.reset()
  }

  return (
    <section
      id="contact"
      className="relative mx-auto max-w-6xl px-6 py-24 md:py-32"
    >
      <div className="pointer-events-none absolute left-1/2 top-10 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/20 blur-[120px]" />

      <SectionHeading
        eyebrow="Contact"
        title="Let's build something great"
        description="Have a project in mind or just want to say hi? My inbox is always open."
      />

      <div className="mt-14 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="glass glow-sm flex flex-col justify-between rounded-3xl p-8">
          <div>
            <h3 className="text-xl font-semibold">Get in touch</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              I&apos;m currently available for freelance work and full-time
              roles. Let&apos;s talk about how I can help.
            </p>
            <div className="mt-6 space-y-4">
              <a
                href="mailto:hello@aarav.dev"
                className="flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/12 text-primary">
                  <Mail className="h-4 w-4" />
                </span>
                hello@aarav.dev
              </a>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/12 text-primary">
                  <MapPin className="h-4 w-4" />
                </span>
                Bengaluru, India · Remote friendly
              </div>
            </div>
          </div>

          <div className="mt-8 flex gap-2">
            {socials.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="grid h-11 w-11 place-items-center rounded-xl border border-border text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="glass glow-sm rounded-3xl p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="flex flex-col gap-2 text-sm">
              <span className="text-muted-foreground">Name</span>
              <input
                required
                name="name"
                type="text"
                placeholder="Jane Doe"
                className="rounded-xl border border-border bg-background/50 px-4 py-3 text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary/60"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm">
              <span className="text-muted-foreground">Email</span>
              <input
                required
                name="email"
                type="email"
                placeholder="jane@company.com"
                className="rounded-xl border border-border bg-background/50 px-4 py-3 text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary/60"
              />
            </label>
          </div>
          <label className="mt-5 flex flex-col gap-2 text-sm">
            <span className="text-muted-foreground">Subject</span>
            <input
              required
              name="subject"
              type="text"
              placeholder="Project inquiry"
              className="rounded-xl border border-border bg-background/50 px-4 py-3 text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary/60"
            />
          </label>
          <label className="mt-5 flex flex-col gap-2 text-sm">
            <span className="text-muted-foreground">Message</span>
            <textarea
              required
              name="message"
              rows={5}
              placeholder="Tell me about your project..."
              className="resize-none rounded-xl border border-border bg-background/50 px-4 py-3 text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary/60"
            />
          </label>
          <button
            type="submit"
            disabled={sent}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.01] glow disabled:opacity-80"
          >
            {sent ? (
              <>
                <Check className="h-4 w-4" /> Message sent
              </>
            ) : (
              <>
                <Send className="h-4 w-4" /> Send message
              </>
            )}
          </button>
        </form>
      </div>
    </section>
  )
}
