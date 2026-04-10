import { useState } from 'react'

const SKILL_GROUPS = [
  {
    title: 'Technical',
    items: [
      'JavaScript / TypeScript',
      'React',
      'Node.js',
      'Python',
      'SQL',
      'REST APIs',
      'Git',
      'Material UI',
      'LLMs',
      'RAG',
      'AI Agents',
      'Prompt Engineering',
      'Figma',
      'Mobbin',
      'PostgreSQL',
      'Firebase',
      'Supabase',
    ],
  },
  {
    title: 'Tools',
    items: ['Vite', 'VS Code', 'Docker', 'Linux', 'CI/CD', 'Notion', 'Postman', 'Cursor', 'Claude Code'],
  },
  {
    title: 'Soft Skills',
    items: ['Communication', 'Problem solving', 'Collaboration', 'Documentation', 'Mentorship'],
  },
]

function Skills() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <div className="section-padding bg-card">
      <div className="container-wide max-w-2xl">
        <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-foreground">
          Skills
        </h2>
        <div className="mt-8 rounded-xl border border-border bg-background overflow-hidden">
          {SKILL_GROUPS.map((group, index) => {
            const isOpen = openIndex === index
            return (
              <div
                key={group.title}
                className="border-b border-border last:border-b-0"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className="w-full flex items-center justify-between gap-4 py-4 px-5 text-left hover:bg-muted/30 transition-colors"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm font-semibold uppercase tracking-wider text-foreground">
                    {group.title}
                  </span>
                  <svg
                    className={`shrink-0 w-5 h-5 text-muted-foreground transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <div
                  className={`grid transition-[grid-template-rows] duration-200 ease-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                  aria-hidden={!isOpen}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 pb-4 pt-0">
                      <ul className="flex flex-wrap gap-2">
                        {group.items.map((skill) => (
                          <li key={skill}>
                            <span className="inline-block rounded-md bg-muted/80 px-3 py-1.5 text-sm text-foreground border border-border/50">
                              {skill}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default Skills
