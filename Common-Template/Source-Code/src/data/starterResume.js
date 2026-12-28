export const starterResume = {
  name: 'Olivia Rhye',
  role: 'Product Designer',
  headline: 'Designing digital products people love.',
  email: 'olivia.rhye@email.com',
  phone: '+1 (555) 000-0000',
  location: 'San Francisco, CA',
  linkedin: 'linkedin.com/in/olivia-rhye',
  github: 'github.com/oliviarhye',
  portfolio: 'oliviarhye.design',
  summary:
    'Product designer with 6+ years of experience creating intuitive digital products. I partner with cross-functional teams to turn complex problems into thoughtful, user-centered experiences that make a measurable impact.',
  experience: [
    {
      role: 'Senior Product Designer',
      company: 'Layers',
      date: '2021 — Present',
      location: 'San Francisco, CA',
      bullets: [
        'Led end-to-end design for a new analytics platform, increasing customer activation by 32%.',
        'Built and maintained a design system used by 5 product teams across web and mobile.',
        'Partnered with research and engineering to ship 12 customer-requested features.',
      ],
    },
    {
      role: 'Product Designer',
      company: 'Sisyphus',
      date: '2018 — 2021',
      location: 'New York, NY',
      bullets: [
        'Redesigned onboarding, improving first-week retention by 24%.',
        'Translated customer insights into clear product flows and interactive prototypes.',
      ],
    },
  ],
  internships: [],
  education: [
    {
      degree: 'BFA, Graphic Design',
      school: 'Rhode Island School of Design',
      date: '2014 — 2018',
      location: 'Providence, RI',
    },
  ],
  technicalSkills: ['Product design', 'Design systems', 'Prototyping', 'Figma', 'User research', 'HTML & CSS'],
  softSkills: ['Collaboration', 'Communication', 'Problem solving'],
  certifications: [],
  projects: [],
}

export const editorSections = [
  { id: 'profile', label: 'Personal details', short: '01' },
  { id: 'experience', label: 'Work experience', short: '02' },
  { id: 'internships', label: 'Internships', short: '03' },
  { id: 'education', label: 'Education', short: '04' },
  { id: 'technical-skills', label: 'Technical skills', short: '05' },
  { id: 'soft-skills', label: 'Soft skills', short: '06' },
  { id: 'certifications', label: 'Certifications', short: '07' },
  { id: 'projects', label: 'Projects & management', short: '08' },
]

export const defaultSectionOrder = [
  'summary',
  'experience',
  'internships',
  'education',
  'projects',
  'certifications',
  'technical-skills',
  'soft-skills',
]

export const accentColors = [
  { label: 'Violet', value: '#7658e8' },
  { label: 'Indigo', value: '#4d60d2' },
  { label: 'Rose', value: '#d35f91' },
  { label: 'Azure', value: '#397ec4' },
]
