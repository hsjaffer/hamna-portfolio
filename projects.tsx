import Image from 'next/image'
import {
  ArrowUpRight,
  Bot,
  Code2,
  ImageIcon,
  Mails,
  MessageCircle,
  Sparkles,
  UserPlus,
} from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

const projects = [
  {
    title: 'Library Management System',
    tag: 'MERN',
    description:
      'A MERN platform to manage books, members, and borrowing/return records through a centralized dashboard, with RESTful APIs, CRUD operations, and MongoDB for efficient data storage.',
    image: '/projects/library.png',
    stack: ['MongoDB', 'Express', 'React', 'Node.js', 'REST API'],
    year: '2026',
  },
  {
    title: 'Smart City Management System',
    tag: 'MERN',
    description:
      'A MERN Smart City system to manage traffic, utilities, and emergency services through a centralized dashboard, built with REST APIs, CRUD operations, and MongoDB for efficient data management.',
    image: '/projects/smart-city.png',
    stack: ['React', 'Node.js', 'Express', 'MongoDB'],
    year: '2026',
  },
  {
    title: 'Movie Analytics Platform',
    tag: 'MERN',
    description:
      'A MERN platform to analyze movie ratings, genres, and trends using MongoDB, with REST APIs and an interactive dashboard featuring search and analytics.',
    image: '/projects/movie-analytics.png',
    stack: ['React', 'Node.js', 'MongoDB', 'REST API'],
    year: '2026',
  },
]

const automations = [
  {
    icon: MessageCircle,
    title: 'WhatsApp AI Agent',
    period: '2025 – 2026',
    description:
      'Reads incoming WhatsApp messages, understands intent, and replies automatically with an LLM. Built on webhook triggers and conditional logic to handle varied inputs reliably.',
  },
  {
    icon: Mails,
    title: 'Automated Email Reply Workflow',
    period: '2025 – 2026',
    description:
      'Classifies incoming emails by intent, drafts an AI reply, and sends it automatically. Unclear emails are held for manual review instead of being sent.',
  },
  {
    icon: UserPlus,
    title: 'Lead Enrichment & CRM Sync',
    period: '2026',
    description:
      'Captures new leads, enriches them with data from outside sources, scores them, and saves everything to Airtable — with zero manual data entry.',
  },
  {
    icon: Sparkles,
    title: 'AI Feedback Manager',
    period: '2025 – 2026',
    description:
      'Collects feedback across channels, runs sentiment analysis, sorts responses by category, and instantly flags urgent ones to the right person.',
  },
  {
    icon: ImageIcon,
    title: 'AI Thumbnail Generator',
    period: '2025',
    description:
      'Takes a topic, builds an image prompt, calls an AI image API, and returns a finished thumbnail in under 60 seconds.',
  },
  {
    icon: Bot,
    title: 'Personalised Customer Experience Agent',
    period: '2026',
    description:
      "Pulls a customer's history and preferences, passes them to an AI model, and generates a response tailored to that specific person.",
  },
]

export function Projects() {
  return (
    <section
      id="projects"
      className="relative mx-auto max-w-6xl px-6 py-24 md:py-32"
    >
      <SectionHeading
        eyebrow="Projects"
        title="MERN stack projects"
        description="Full-stack applications I've designed and built with MongoDB, Express, React, and Node.js."
      />

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <Reveal key={project.title} delay={i * 0.08}>
            <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card/40 transition-all duration-300 hover:border-primary/40 hover:glow-sm">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={project.image || '/placeholder.svg'}
                  alt={`${project.title} interface preview`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
                <span className="absolute left-4 top-4 rounded-full border border-primary/30 bg-background/70 px-3 py-1 font-mono text-xs text-primary backdrop-blur">
                  {project.tag}
                </span>
                <span className="absolute right-4 top-4 rounded-full bg-background/70 px-3 py-1 font-mono text-xs text-muted-foreground backdrop-blur">
                  {project.year}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-lg font-semibold tracking-tight text-balance">
                    {project.title}
                  </h3>
                  <a
                    href="https://github.com/hsjaffer"
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${project.title} source code`}
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                  >
                    <Code2 className="h-4 w-4" />
                  </a>
                </div>
                <p className="mt-3 flex-1 text-pretty text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2 font-mono text-xs">
                  {project.stack.map((s) => (
                    <li
                      key={s}
                      className="rounded-md border border-border bg-background/40 px-2.5 py-1 text-muted-foreground"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <div className="mt-20">
        <SectionHeading
          eyebrow="AI Automation"
          title="n8n workflows & AI agents"
          description="Intelligent automations that connect LLMs, APIs, and webhooks into reliable, hands-off pipelines."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {automations.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.06}>
              <div className="group glass glow-sm flex h-full flex-col rounded-2xl p-6 transition-transform hover:-translate-y-1">
                <div className="flex items-center justify-between gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/12 text-primary transition-transform group-hover:scale-110">
                    <item.icon className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">
                    {item.period}
                  </span>
                </div>
                <h3 className="mt-4 font-medium text-balance">{item.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
                <div className="mt-4 flex items-center gap-2 font-mono text-xs text-primary">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                  Built with n8n + LLM APIs
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
