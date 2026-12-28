const STORAGE_KEY = 'resume-forge-draft-v1'
const ACTIVITY_KEY = 'resume-forge-activity-v1'
const LIBRARY_KEY = 'resume-forge-library-v1'
const ACTIVE_RESUME_KEY = 'resume-forge-active-resume-v1'
const PREFERENCES_KEY = 'resume-forge-preferences-v1'

function normalizeResume(resume) {
  const { skills: legacySkills, website: legacyWebsite, ...resumeData } = resume
  const normalizeRole = (item) => ({ role: '', company: '', date: '', location: '', bullets: [], ...item, bullets: Array.isArray(item.bullets) ? item.bullets : [] })
  return {
    ...resumeData,
    name: resume.name || '',
    role: resume.role || '',
    headline: resume.headline || resume.role || '',
    email: resume.email || '',
    phone: resume.phone || '',
    location: resume.location || '',
    linkedin: resume.linkedin || '',
    github: resume.github || '',
    portfolio: resume.portfolio || legacyWebsite || '',
    summary: resume.summary || '',
    experience: Array.isArray(resume.experience) ? resume.experience.map(normalizeRole) : [],
    internships: Array.isArray(resume.internships) ? resume.internships.map(normalizeRole) : [],
    education: Array.isArray(resume.education) ? resume.education.map((item) => ({ degree: '', school: '', date: '', location: '', achievements: [], ...item, achievements: Array.isArray(item.achievements) ? item.achievements : [] })) : [],
    technicalSkills: Array.isArray(resume.technicalSkills) ? resume.technicalSkills : Array.isArray(legacySkills) ? legacySkills : [],
    softSkills: Array.isArray(resume.softSkills) ? resume.softSkills : [],
    certifications: Array.isArray(resume.certifications) ? resume.certifications.map((item) => ({ name: '', issuer: '', date: '', credential: '', ...item })) : [],
    projects: Array.isArray(resume.projects) ? resume.projects.map((item) => ({ name: '', role: '', date: '', url: '', bullets: [], ...item, bullets: Array.isArray(item.bullets) ? item.bullets : [] })) : [],
  }
}

export function loadResume() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (!saved) return null
    const resume = JSON.parse(saved)
    if (!resume || typeof resume !== 'object') return null
    return normalizeResume(resume)
  } catch (error) {
    console.warn('Could not load the saved resume draft.', error)
    return null
  }
}

export function saveResume(resume) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(resume))
    return true
  } catch (error) {
    console.warn('Could not save the resume draft.', error)
    return false
  }
}

export function getCompletion(resume) {
  const checks = [
    Boolean(resume.name.trim()),
    Boolean(resume.role.trim()),
    Boolean(resume.headline.trim()),
    Boolean(resume.email.trim()),
    Boolean(resume.location.trim()),
    Boolean(resume.summary.trim()),
    resume.experience.some((item) => item.role.trim() && item.company.trim()),
    resume.education.some((item) => item.degree.trim() && item.school.trim()),
    resume.technicalSkills.length > 0,
  ]

  return Math.round((checks.filter(Boolean).length / checks.length) * 100)
}

export function createSummarySuggestion(resume) {
  const facts = []
  const roles = [...resume.experience, ...resume.internships]
    .filter((item) => item.role.trim() || item.company.trim())
    .slice(0, 2)
    .map((item) => {
      const position = [item.role, item.company].filter(Boolean).join(' at ')
      const achievement = item.bullets.find(Boolean)
      return achievement ? `${position}: ${achievement}` : position
    })
  if (roles.length) facts.push(`Experience includes ${roles.join('; ')}.`)

  const education = resume.education
    .filter((item) => item.degree.trim() || item.school.trim())
    .slice(0, 2)
    .map((item) => [item.degree, item.school].filter(Boolean).join(' — '))
  if (education.length) facts.push(`Education includes ${education.join('; ')}.`)

  const projects = resume.projects
    .filter((item) => item.name.trim())
    .slice(0, 2)
    .map((item) => {
      const project = [item.name, item.role].filter(Boolean).join(' — ')
      const achievement = item.bullets.find(Boolean)
      return achievement ? `${project}: ${achievement}` : project
    })
  if (projects.length) facts.push(`Project work includes ${projects.join('; ')}.`)

  const technicalSkills = resume.technicalSkills.filter(Boolean).slice(0, 6)
  const softSkills = resume.softSkills.filter(Boolean).slice(0, 4)
  if (technicalSkills.length) facts.push(`Technical skills include ${technicalSkills.join(', ')}.`)
  if (softSkills.length) facts.push(`Professional strengths include ${softSkills.join(', ')}.`)

  const title = resume.role.trim() || resume.headline.trim()
  const headline = resume.headline.trim() && resume.headline.trim() !== title ? `${resume.headline.trim()}.` : ''
  return [title && `${title}.`, headline, ...facts].filter(Boolean).join(' ')
}

export function polishDescription(text) {
  const substitutions = [
    [/\bin order to\b/gi, 'to'],
    [/\butilized\b/gi, 'used'],
    [/\bhelped with\b/gi, 'supported'],
    [/\bworked with\b/gi, 'collaborated with'],
    [/\bwas able to\b/gi, 'completed'],
  ]

  return text.split('\n').map((line) => {
    let polished = line.trim().replace(/^[•*-]\s*/, '')
    substitutions.forEach(([pattern, replacement]) => {
      polished = polished.replace(pattern, replacement)
    })
    if (polished) {
      polished = polished[0].toLocaleUpperCase() + polished.slice(1)
      if (!/[.!?]$/.test(polished)) polished += '.'
    }
    return polished
  }).join('\n')
}

export function getAtsReadiness(resume) {
  const roles = [...resume.experience, ...resume.internships]
  const bullets = [...roles.flatMap((item) => item.bullets), ...resume.projects.flatMap((item) => item.bullets)].filter((bullet) => bullet.trim())
  const skillCount = [...resume.technicalSkills, ...resume.softSkills].filter((skill) => skill.trim()).length
  const checks = [
    { complete: Boolean(resume.email.trim() && resume.phone.trim()), points: 15 },
    { complete: resume.summary.trim().length >= 100, points: 20 },
    { complete: roles.some((item) => item.role.trim() && item.company.trim()) || resume.projects.some((item) => item.name.trim()), points: 20 },
    { complete: bullets.some((bullet) => /\d+%|\b\d{2,}\b/.test(bullet)), points: 15 },
    { complete: skillCount >= 5, points: 20 },
    { complete: resume.education.some((item) => item.degree.trim() && item.school.trim()), points: 10 },
  ]

  return checks.reduce((score, check) => score + (check.complete ? check.points : 0), 0)
}

export function getAtsSuggestions(resume) {
  const roles = [...resume.experience, ...resume.internships]
  const bullets = [...roles.flatMap((item) => item.bullets), ...resume.projects.flatMap((item) => item.bullets)].filter((bullet) => bullet.trim())
  const skillCount = [...resume.technicalSkills, ...resume.softSkills].filter((skill) => skill.trim()).length
  const suggestions = []
  if (!resume.email.trim() || !resume.phone.trim()) suggestions.push('Add complete contact details.')
  if (resume.summary.trim().length < 100) suggestions.push('Expand your summary with role-specific keywords.')
  if (!roles.some((item) => item.role.trim() && item.company.trim()) && !resume.projects.some((item) => item.name.trim())) suggestions.push('Add work, internship, or project experience.')
  if (!bullets.some((bullet) => /\d+%|\b\d{2,}\b/.test(bullet))) suggestions.push('Add measurable outcomes to an experience bullet.')
  if (skillCount < 5) suggestions.push('Add at least five relevant skills.')
  if (!resume.education.some((item) => item.degree.trim() && item.school.trim())) suggestions.push('Add education or relevant certifications.')
  return suggestions.slice(0, 3)
}

export function loadActivity() {
  try {
    const saved = window.localStorage.getItem(ACTIVITY_KEY)
    return saved ? JSON.parse(saved) : []
  } catch (error) {
    console.warn('Could not load recent resume activity.', error)
    return []
  }
}

export function saveActivity(activity) {
  try {
    window.localStorage.setItem(ACTIVITY_KEY, JSON.stringify(activity.slice(0, 8)))
  } catch (error) {
    console.warn('Could not save recent resume activity.', error)
  }
}

export function loadResumeLibrary() {
  try {
    const saved = window.localStorage.getItem(LIBRARY_KEY)
    if (!saved) return null
    const library = JSON.parse(saved)
    return Array.isArray(library)
      ? library.filter((item) => item && item.id && item.resume && typeof item.resume === 'object')
        .map((item) => ({ title: item.resume.name || 'My resume', updatedAt: new Date().toISOString(), isDeleted: false, ...item, resume: normalizeResume(item.resume) }))
      : null
  } catch (error) {
    console.warn('Could not load the resume library.', error)
    return null
  }
}

export function saveResumeLibrary(library) {
  try {
    window.localStorage.setItem(LIBRARY_KEY, JSON.stringify(library))
  } catch (error) {
    console.warn('Could not save the resume library.', error)
  }
}

export function loadActiveResumeId() {
  try {
    return window.localStorage.getItem(ACTIVE_RESUME_KEY)
  } catch (error) {
    console.warn('Could not load the selected resume.', error)
    return null
  }
}

export function saveActiveResumeId(id) {
  try {
    window.localStorage.setItem(ACTIVE_RESUME_KEY, id)
  } catch (error) {
    console.warn('Could not save the selected resume.', error)
  }
}

export function loadResumePreferences() {
  try {
    const saved = window.localStorage.getItem(PREFERENCES_KEY)
    return saved ? JSON.parse(saved) : {}
  } catch (error) {
    console.warn('Could not load resume design preferences.', error)
    return {}
  }
}

export function saveResumePreferences(preferences) {
  try {
    window.localStorage.setItem(PREFERENCES_KEY, JSON.stringify(preferences))
  } catch (error) {
    console.warn('Could not save resume design preferences.', error)
  }
}

const skillLearningTopics = {
  'agile': 'Agile planning, sprint cycles, and retrospectives',
  'aws': 'AWS core services and cloud architecture fundamentals',
  'docker': 'Containerization fundamentals with Docker',
  'figma': 'Figma components, prototyping, and collaborative workflows',
  'javascript': 'JavaScript fundamentals and modern ES features',
  'kubernetes': 'Kubernetes orchestration and deployment basics',
  'python': 'Python programming fundamentals and practical scripting',
  'react': 'React components, hooks, and state management',
  'sql': 'SQL querying, joins, and relational data modeling',
  'tableau': 'Tableau dashboards and data storytelling',
  'typescript': 'TypeScript types, interfaces, and application patterns',
  'user research': 'Interview planning, usability testing, and synthesis',
  'product strategy': 'Product discovery, prioritization, and roadmapping',
  'project management': 'Project scoping, stakeholder updates, and delivery planning',
  'communication': 'Clear written updates and structured presentations',
  'leadership': 'Goal setting, delegation, and team feedback',
}

const knownSkills = Object.keys(skillLearningTopics)
const keywordStopwords = new Set([
  'about', 'across', 'after', 'also', 'and', 'are', 'being', 'build', 'can', 'candidate',
  'company', 'create', 'develop', 'experience', 'from', 'have', 'ideal', 'into', 'into',
  'join', 'looking', 'more', 'must', 'our', 'role', 'should', 'skills', 'team', 'that',
  'their', 'this', 'through', 'using', 'with', 'will', 'work', 'years', 'your',
])

function normalizedText(text) {
  return text.toLocaleLowerCase().replace(/[^a-z0-9+#.]+/g, ' ')
}

function resumeSearchText(resume) {
  const entries = [
    resume.role, resume.headline, resume.summary,
    ...resume.technicalSkills, ...resume.softSkills,
    ...resume.experience.flatMap((item) => [item.role, item.company, ...item.bullets]),
    ...resume.internships.flatMap((item) => [item.role, item.company, ...item.bullets]),
    ...resume.education.flatMap((item) => [item.degree, item.school, ...(item.achievements || [])]),
    ...resume.certifications.map((item) => [item.name, item.issuer].join(' ')),
    ...resume.projects.flatMap((item) => [item.name, item.role, ...item.bullets]),
  ]
  return normalizedText(entries.filter(Boolean).join(' '))
}

export function analyzeJobMatch(resume, jobDescription) {
  const jobText = normalizedText(jobDescription)
  const tokens = jobText.match(/[a-z][a-z0-9+#.]{2,}/g) || []
  const counts = new Map()
  tokens.forEach((token) => {
    if (!keywordStopwords.has(token) && !/^\d/.test(token)) counts.set(token, (counts.get(token) || 0) + 1)
  })

  const jobSkills = knownSkills.filter((skill) => jobText.includes(skill))
  const rankedTerms = [...counts.entries()]
    .sort((left, right) => right[1] - left[1] || left[0].localeCompare(right[0]))
    .map(([term]) => term)
    .filter((term) => !jobSkills.some((skill) => skill.includes(term)))
  const keywords = [...new Set([...jobSkills, ...rankedTerms])].slice(0, 16)
  const resumeText = resumeSearchText(resume)
  const matched = keywords.filter((keyword) => resumeText.includes(keyword))
  const missing = keywords.filter((keyword) => !resumeText.includes(keyword))

  return {
    keywords,
    matched,
    missing,
    matchPercent: keywords.length ? Math.round((matched.length / keywords.length) * 100) : 0,
  }
}

export function analyzeSkillGaps(resume, jobDescription) {
  const jobText = normalizedText(jobDescription)
  const resumeText = resumeSearchText(resume)
  const roleSkills = knownSkills.filter((skill) => jobText.includes(skill)).sort()

  return {
    matched: roleSkills.filter((skill) => resumeText.includes(skill)),
    missing: roleSkills.filter((skill) => !resumeText.includes(skill)).map((skill) => ({
      skill,
      learningTopic: skillLearningTopics[skill],
    })),
  }
}

export function generateInterviewPrep(resume, role) {
  const selectedRole = role.trim() || resume.role.trim() || 'your target role'
  const firstExperience = [...resume.experience, ...resume.internships].find((item) => item.role.trim() || item.company.trim())
  const firstProject = resume.projects.find((item) => item.name.trim())
  const example = firstExperience
    ? `${[firstExperience.role, firstExperience.company].filter(Boolean).join(' at ')}${firstExperience.bullets?.[0] ? `: ${firstExperience.bullets[0].replace(/[.!?]$/, '')}.` : '.'}`
    : firstProject
      ? `${firstProject.name}${firstProject.bullets?.[0] ? `: ${firstProject.bullets[0].replace(/[.!?]$/, '')}.` : '.'}`
      : 'Add a specific example from your work or projects here before using this answer.'
  const skills = [...resume.technicalSkills, ...resume.softSkills].filter(Boolean).slice(0, 4)
  const skillsAnswer = skills.length ? `The skills I’ve listed include ${skills.join(', ')}. I can share a specific example of how I used these in my work.` : 'Add relevant skills to your resume, then connect one to a specific example from your experience.'
  const projectAnswer = firstProject
    ? `One project I can discuss is ${firstProject.name}${firstProject.role ? `, where I contributed as ${firstProject.role}` : ''}${firstProject.bullets?.[0] ? `. ${firstProject.bullets[0].replace(/[.!?]$/, '')}.` : '.'}`
    : example

  return [
    { question: `What interests you about this ${selectedRole} role?`, answer: `I’m exploring ${selectedRole} opportunities that align with my background as ${resume.role || selectedRole}. ${resume.headline ? `My professional focus is ${resume.headline}` : 'I’m looking for a role where I can apply the experience and skills listed on my resume.'}` },
    { question: 'Tell me about a piece of work you’re proud of.', answer: example },
    { question: `Which skills would you bring to a ${selectedRole} team?`, answer: skillsAnswer },
    { question: 'Tell me about a project you worked on.', answer: projectAnswer },
  ]
}

export function generateCoverLetter(resume, role, jobDescription) {
  const targetRole = role.trim() || resume.role.trim() || '[Target role]'
  const experience = [...resume.experience, ...resume.internships]
    .filter((item) => item.role.trim() || item.company.trim())
    .slice(0, 2)
    .map((item) => [item.role, item.company].filter(Boolean).join(' at '))
  const skills = [...resume.technicalSkills, ...resume.softSkills].filter(Boolean).slice(0, 5)
  const project = resume.projects.find((item) => item.name.trim())
  const opening = `I’m writing to express my interest in the ${targetRole} position. ${resume.headline ? `My professional headline is “${resume.headline}” and` : 'My resume reflects'} my background as ${resume.role || targetRole}.`
  const evidence = experience.length
    ? `My listed experience includes ${experience.join(' and ')}.`
    : 'I’m building my professional experience and would welcome the opportunity to discuss the work shown in my resume.'
  const projectParagraph = project
    ? `I have also included ${project.name}${project.role ? `, where my role was ${project.role}` : ''}${project.bullets?.[0] ? `; ${project.bullets[0].replace(/[.!?]$/, '')}.` : '.'}`
    : ''
  const skillParagraph = skills.length ? `Skills from my profile that relate to this opportunity include ${skills.join(', ')}.` : ''
  const jdTerms = jobDescription ? analyzeJobMatch(resume, jobDescription).matched.slice(0, 5) : []
  const matchParagraph = jdTerms.length ? `The job description mentions ${jdTerms.join(', ')}, which also appear in my resume.` : ''
  const paragraphs = [opening, evidence, projectParagraph, skillParagraph, matchParagraph].filter(Boolean)

  return `Dear Hiring Manager,\n\n${paragraphs.join('\n\n')}\n\nThank you for considering my application. I would be glad to discuss the experience and qualifications included in my resume.\n\nSincerely,\n${resume.name || '[Your name]'}`
}
