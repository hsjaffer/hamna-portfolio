'use client'

import { motion } from 'motion/react'
import { ArrowUpRight, Code2, Link2, Mail } from 'lucide-react'

const stats = [
  { value: '3.87', label: 'CGPA / 4.00' },
  { value: '9+', label: 'Projects built' },
  { value: '6mo', label: 'MERN internship' },
]

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28"
    >
      {/* backdrop */}
      <div className="pointer-events-none absolute inset-0 bg-grid mask-fade-b opacity-60" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-primary/25 blur-[130px] animate-pulse-glow" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[360px] w-[360px] rounded-full bg-chart-3/20 blur-[120px]" />

      <div className="relative mx-auto grid w-full max-w-6xl gap-12 px-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-xs text-primary"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse-glow" />
            Open to internships & freelance work
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-6 text-balance text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
          >
            Hamna Shahid
            <span className="mt-2 block text-primary text-glow">
              MERN Stack Developer
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground"
          >
            Computer Science student at COMSATS University Islamabad. I build
            full-stack web apps with MongoDB, Express, React, and Node.js — and
            design intelligent n8n automation workflows powered by LLMs.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.03] glow"
            >
              View my work
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-primary/10"
            >
              Get in touch
            </a>
            <div className="ml-1 flex items-center gap-1">
              {[
                {
                  icon: Code2,
                  label: 'GitHub',
                  href: 'https://github.com/hsjaffer',
                },
                {
                  icon: Link2,
                  label: 'LinkedIn',
                  href: 'https://linkedin.com/in/hamna-shahid-55a56124b',
                },
                {
                  icon: Mail,
                  label: 'Email',
                  href: 'mailto:hamnashahidjaffer456@gmail.com',
                },
              ].map(({ icon: Icon, label, href }) => (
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
          </motion.div>

          <motion.dl
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-12 grid max-w-lg grid-cols-3 gap-4"
          >
            {stats.map((s) => (
              <div
                key={s.label}
                className="glass rounded-2xl px-4 py-5 text-center"
              >
                <dt className="text-2xl font-semibold text-foreground sm:text-3xl">
                  {s.value}
                </dt>
                <dd className="mt-1 text-xs text-muted-foreground">
                  {s.label}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Code card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative mx-auto w-full max-w-md animate-float"
        >
          <div className="glass glow rounded-2xl p-1">
            <div className="flex items-center gap-2 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-destructive/70" />
              <span className="h-3 w-3 rounded-full bg-chart-4/70" />
              <span className="h-3 w-3 rounded-full bg-primary/70" />
              <span className="ml-2 font-mono text-xs text-muted-foreground">
                developer.ts
              </span>
            </div>
            <pre className="overflow-x-auto rounded-xl bg-background/60 p-5 font-mono text-[13px] leading-relaxed">
              <code>
                <span className="text-primary">const</span>{' '}
                <span className="text-foreground">developer</span> = {'{'}
                {'\n'}
                {'  '}name: <span className="text-chart-4">{"'Hamna Shahid'"}</span>,
                {'\n'}
                {'  '}role:{' '}
                <span className="text-chart-4">{"'MERN Stack Dev'"}</span>,{'\n'}
                {'  '}stack: [<span className="text-chart-4">{"'Mongo'"}</span>,{' '}
                <span className="text-chart-4">{"'Express'"}</span>,{'\n'}
                {'    '}
                <span className="text-chart-4">{"'React'"}</span>,{' '}
                <span className="text-chart-4">{"'Node'"}</span>],{'\n'}
                {'  '}focus:{' '}
                <span className="text-chart-4">{"'AI automation'"}</span>,{'\n'}
                {'  '}university:{' '}
                <span className="text-chart-4">{"'COMSATS'"}</span>,{'\n'}
                {'  '}
                <span className="text-primary">buildsWithN8n</span>:{' '}
                <span className="text-chart-2">true</span>,{'\n'}
                {'}'}
              </code>
            </pre>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
