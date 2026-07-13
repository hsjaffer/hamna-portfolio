import { BookOpen, GraduationCap } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

const education = [
  {
    degree: 'BS Computer Science',
    school: 'COMSATS University Islamabad',
    period: '2024 — Present',
    description:
      '5th Semester · CGPA 3.87 / 4.00 · Islamabad, Pakistan. Building a strong foundation across software engineering, algorithms, and databases.',
  },
]

const coursework = [
  'Data Structures & Algorithms',
  'Design & Analysis of Algorithms',
  'Object-Oriented Programming',
  'Advanced Databases',
  'Software Design & Logic',
  'Operating Systems',
]

export function Education() {
  return (
    <section
      id="education"
      className="relative mx-auto max-w-6xl px-6 py-24 md:py-32"
    >
      <SectionHeading
        eyebrow="Education"
        title="Foundations & coursework"
        description="Formal computer science training that keeps my fundamentals sharp."
      />

      <div className="mt-14 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-4">
          {education.map((item, i) => (
            <Reveal key={item.degree} delay={i * 0.08}>
              <div className="glass glow-sm flex gap-4 rounded-2xl p-6">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/12 text-primary">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-semibold">{item.degree}</h3>
                    <span className="font-mono text-xs text-primary">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-muted-foreground">
                    {item.school}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="glass glow-sm h-full rounded-2xl p-6">
            <div className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-primary" />
              <h3 className="font-mono text-sm uppercase tracking-widest text-primary">
                Key Coursework
              </h3>
            </div>
            <ul className="mt-5 space-y-3">
              {coursework.map((c) => (
                <li
                  key={c}
                  className="flex items-center gap-3 rounded-xl border border-border bg-background/40 px-4 py-3 text-sm text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
