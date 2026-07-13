import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

const roles = [
  {
    role: 'MERN Stack Development Intern',
    company: 'Junaid Zaidi Library, COMSATS University Islamabad',
    period: '2026 · 6 months',
    description:
      'Worked on MERN stack development with React.js, Node.js, Express.js, and MongoDB. Developed and integrated RESTful APIs, designed and managed MongoDB databases (schema design and CRUD operations), and collaborated with the team to build and improve web-based library management features. Used Git/GitHub for version control and took part in testing and debugging to improve application performance.',
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'Git'],
  },
]

export function Experience() {
  return (
    <section
      id="experience"
      className="relative mx-auto max-w-4xl px-6 py-24 md:py-32"
    >
      <SectionHeading
        eyebrow="Experience"
        title="Where I've made an impact"
        description="Hands-on MERN stack development experience building real, production web applications."
      />

      <div className="relative mt-14">
        <div className="absolute left-4 top-2 bottom-2 w-px bg-gradient-to-b from-primary/60 via-border to-transparent md:left-1/2" />
        <div className="space-y-8">
          {roles.map((item, i) => (
            <Reveal key={item.role} delay={i * 0.08}>
              <div
                className={`relative flex flex-col gap-4 md:flex-row md:items-center ${
                  i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                <span className="absolute left-4 top-6 z-10 h-3 w-3 -translate-x-1/2 rounded-full bg-primary glow-sm md:left-1/2" />
                <div className="hidden flex-1 md:block" />
                <div className="glass glow-sm ml-10 flex-1 rounded-2xl p-6 md:ml-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-semibold">{item.role}</h3>
                    <span className="font-mono text-xs text-primary">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-muted-foreground">
                    {item.company}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2 font-mono text-xs">
                    {item.tags.map((t) => (
                      <li
                        key={t}
                        className="rounded-md border border-primary/25 bg-primary/10 px-2.5 py-1 text-primary"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
