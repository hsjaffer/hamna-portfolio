import { Cpu, Rocket, ShieldCheck, Workflow } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

const highlights = [
  {
    icon: Rocket,
    title: 'MERN full-stack',
    description:
      'Building end-to-end apps with React, Node.js, Express, and MongoDB from schema to UI.',
  },
  {
    icon: Cpu,
    title: 'AI automation',
    description:
      'Designing n8n workflows and LLM-powered agents that remove repetitive manual work.',
  },
  {
    icon: Workflow,
    title: 'REST APIs',
    description:
      'Creating clean RESTful services with CRUD operations and thoughtful data models.',
  },
  {
    icon: ShieldCheck,
    title: 'Strong CS foundation',
    description:
      'DSA, algorithms, OOP, and database design backed by a 3.87 CGPA at COMSATS.',
  },
]

export function About() {
  return (
    <section id="about" className="relative mx-auto max-w-6xl px-6 py-24 md:py-32">
      <SectionHeading
        eyebrow="About"
        title="Turning complex problems into elegant products"
        description="I'm a Computer Science student and MERN stack developer with a strong focus on AI-driven automation using n8n and LLMs."
      />

      <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <Reveal className="glass glow-sm rounded-3xl p-8">
          <p className="text-pretty leading-relaxed text-muted-foreground">
            I&apos;m a 5th-semester Computer Science student at COMSATS
            University Islamabad, where I&apos;ve built MERN projects ranging
            from a Library Management System to a Smart City platform and a
            Movie Analytics dashboard. I recently completed a 6-month MERN stack
            internship at Junaid Zaidi Library, CUI.
          </p>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Alongside web development, I design AI automation workflows in n8n —
            from WhatsApp agents and email reply systems to lead enrichment and
            feedback analysis — connecting LLMs, APIs, and webhooks into
            reliable, hands-off pipelines.
          </p>
          <div className="mt-6 flex flex-wrap gap-2 font-mono text-xs">
            {['MongoDB', 'Express', 'React', 'Node.js', 'n8n', 'Python'].map(
              (t) => (
                <span
                  key={t}
                  className="rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-primary"
                >
                  {t}
                </span>
              ),
            )}
          </div>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2">
          {highlights.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08}>
              <div className="group h-full rounded-2xl border border-border bg-card/40 p-6 transition-colors hover:border-primary/40">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/12 text-primary transition-transform group-hover:scale-110">
                  <item.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-medium">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
