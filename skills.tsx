import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

const groups = [
  {
    title: 'AI & Automation',
    skills: [
      'n8n',
      'LLM APIs',
      'AI Agent Design',
      'Prompt Engineering',
      'Webhook Automation',
    ],
  },
  {
    title: 'Programming',
    skills: ['Python', 'Java', 'C++'],
  },
  {
    title: 'Web',
    skills: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js'],
  },
  {
    title: 'Databases',
    skills: ['MongoDB', 'SQL', 'Airtable'],
  },
  {
    title: 'CS Subjects',
    skills: [
      'DSA',
      'Design & Analysis of Algorithms',
      'Operating Systems',
      'OOP',
      'Software Design',
    ],
  },
  {
    title: 'Design & Tools',
    skills: [
      'Git',
      'GitHub',
      'VS Code',
      'Figma',
      'Canva',
      'Photoshop',
      'Video Editing',
    ],
  },
]

export function Skills() {
  return (
    <section
      id="skills"
      className="relative mx-auto max-w-6xl px-6 py-24 md:py-32"
    >
      <div className="pointer-events-none absolute left-1/2 top-20 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/15 blur-[120px]" />

      <SectionHeading
        eyebrow="Skills"
        title="The stack I build with"
        description="A toolkit spanning AI automation, full-stack web development, core computer science, and design."
      />

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map((group, i) => (
          <Reveal key={group.title} delay={i * 0.06}>
            <div className="glass glow-sm h-full rounded-2xl p-6 transition-transform hover:-translate-y-1">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-primary animate-pulse-glow" />
                <h3 className="font-mono text-sm uppercase tracking-widest text-primary">
                  {group.title}
                </h3>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-lg border border-border bg-background/40 px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
