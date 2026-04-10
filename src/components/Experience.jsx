import { useState } from 'react'

const EXPERIENCE = [
  {
    period: 'Aug 2023 – Oct 2025',
    title: 'Software Engineer',
    org: 'Byte Limited',
    summary:
      'Built and maintained full-stack applications: scalable web systems, stronger backends, and reliable releases with cross-functional teams.',
    bullets: [
      'Developed and maintained web apps with modern full-stack stacks',
      'Built backend systems and APIs for product features',
      'Shipped production-ready features with design, product, and engineering',
      'Improved performance and reliability across the stack',
    ],
    logo: 'https://placehold.co/80x80/252525/888?text=BL',
  },
  {
    period: 'Oct 2023 – Sep 2025',
    title: 'Facilitator',
    org: 'Aurora Foundation',
    summary:
      'Community-focused role: training, youth engagement, and digital skills—helping learners through structured programs and literacy initiatives.',
    bullets: [
      'Facilitated workshops and training sessions',
      'Delivered structured learning content and activities',
      'Supported participation and understanding for diverse participants',
      'Contributed to capacity-building and digital literacy programs',
    ],
    logo: 'https://placehold.co/80x80/252525/888?text=AF',
  },
  {
    period: 'May 2025 – Aug 2025',
    title: 'Web Developer Intern',
    org: 'Walk With Web',
    summary:
      'Internship on real web projects alongside design and development—frontend and backend tasks with a user-focused delivery mindset.',
    bullets: [
      'Helped build and improve web applications',
      'Worked across frontend and backend tasks',
      'Joined planning and team discussions',
      'Supported delivery of user-centered solutions',
    ],
    logo: 'https://placehold.co/80x80/252525/888?text=WW',
  },
  {
    period: 'Sep 2024 – Oct 2024',
    title: 'Project Intern',
    org: 'Innovation SL',
    summary:
      'Short project internship around innovation and digital products—ideation, testing, documentation, and early-stage build cycles.',
    bullets: [
      'Helped develop and test project solutions',
      'Joined ideation and problem-solving sessions',
      'Supported documentation and coordination',
      'Contributed to early-stage product work',
    ],
    logo: 'https://placehold.co/80x80/252525/888?text=IS',
  },
]

const EDUCATION = [
  {
    period: 'Jan 2026 – Dec 2026',
    title: 'Postgraduate — AI & Technology Entrepreneurship',
    org: 'Meltwater Entrepreneurial School of Technology (MEST)',
    summary:
      'Training to build and scale AI-driven products: product development, user validation, startup execution, modern AI systems, and hands-on product building.',
    bullets: [],
    logo: 'https://placehold.co/80x80/252525/888?text=ME',
  },
  {
    period: 'Jan 2022 – Dec 2025',
    title: 'Bachelor of Science — Computer Science',
    org: 'Central University of Sierra Leone',
    summary:
      'Core CS across software engineering, databases, algorithms, and web development—with academic and personal projects in full-stack, user-centered software.',
    bullets: [],
    logo: 'https://placehold.co/80x80/252525/888?text=CU',
  },
  {
    period: '2024',
    title: 'Software Development Program — 6 months',
    org: 'Power Learn Project (PLP)',
    summary:
      'Intensive program focused on practical programming and industry-ready practices—full-stack fundamentals, problem-solving, and team-based delivery.',
    bullets: [
      'Full-stack web development fundamentals',
      'Programming, problem-solving, and software design',
      'Hands-on projects applying real-world development concepts',
      'Foundations in modern web tech and collaboration in tech teams',
    ],
    logo: 'https://placehold.co/80x80/252525/888?text=PL',
  },
]

function AccordionItem({ item, isOpen, onToggle }) {
  return (
    <div className="border-b border-border last:border-b-0">
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center gap-4 py-4 px-3 sm:px-4 text-left hover:bg-muted/30 transition-colors rounded-none"
        aria-expanded={isOpen}
      >
        <div className="shrink-0 w-12 h-12 rounded-lg overflow-hidden bg-muted border border-border flex items-center justify-center">
          <img src={item.logo} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            {item.period}
          </p>
          <p className="font-serif font-semibold text-foreground mt-0.5 truncate">
            {item.title}
          </p>
          <p className="text-sm text-muted-foreground truncate">{item.org}</p>
        </div>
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
          <div className="pb-4 pt-0 ml-16 pr-4">
            <p className="text-sm text-muted-foreground leading-relaxed">{item.summary}</p>
            {item.bullets?.length > 0 && (
              <ul className="mt-3 list-disc list-outside pl-4 space-y-1.5 text-sm text-muted-foreground">
                {item.bullets.map((line) => (
                  <li key={line} className="leading-relaxed">
                    {line}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function AccordionGroup({ title, items, openIndex, onOpenChange }) {
  return (
    <div>
      <h3 className="text-sm font-medium uppercase tracking-widest text-muted-foreground mb-1">
        {title}
      </h3>
      <div className="mt-3 rounded-lg border border-border bg-background overflow-hidden">
        {items.map((item, index) => (
          <AccordionItem
            key={item.period + item.title + item.org}
            item={item}
            isOpen={openIndex === index}
            onToggle={() => onOpenChange(openIndex === index ? -1 : index)}
          />
        ))}
      </div>
    </div>
  )
}

function Experience() {
  const [workOpen, setWorkOpen] = useState(0)
  const [educationOpen, setEducationOpen] = useState(0)

  return (
    <div className="section-padding bg-card">
      <div className="container-wide max-w-5xl">
        <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-foreground">
          Experience
        </h2>
        <div className="mt-10 grid gap-12 lg:grid-cols-2">
          <AccordionGroup
            title="Work"
            items={EXPERIENCE}
            openIndex={workOpen}
            onOpenChange={setWorkOpen}
          />
          <AccordionGroup
            title="Education"
            items={EDUCATION}
            openIndex={educationOpen}
            onOpenChange={setEducationOpen}
          />
        </div>
      </div>
    </div>
  )
}

export default Experience
