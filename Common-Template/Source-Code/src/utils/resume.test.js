import test from 'node:test'
import assert from 'node:assert/strict'
import { analyzeJobMatch, analyzeSkillGaps, createSummarySuggestion, generateCoverLetter, polishDescription } from './resume.js'

const resume = {
  name: 'Taylor Chen',
  role: 'Frontend Developer',
  headline: 'Building accessible web interfaces.',
  email: 'taylor@example.com',
  phone: '555-0100',
  location: 'Remote',
  linkedin: '',
  github: '',
  portfolio: '',
  summary: '',
  experience: [{ role: 'Frontend Developer', company: 'Northstar', date: '2022 — Present', location: 'Remote', bullets: ['Built React components for the customer portal.'] }],
  internships: [],
  education: [{ degree: 'BS Computer Science', school: 'State University', date: '2018 — 2022', location: '', achievements: [] }],
  technicalSkills: ['React', 'JavaScript', 'CSS'],
  softSkills: ['Communication'],
  certifications: [],
  projects: [{ name: 'Transit dashboard', role: 'Developer', date: '', url: '', bullets: ['Created a route planner using React.'] }],
}

test('summary generator only includes profile facts supplied by the user', () => {
  const summary = createSummarySuggestion(resume)
  assert.match(summary, /Frontend Developer/)
  assert.match(summary, /Northstar/)
  assert.match(summary, /State University/)
  assert.match(summary, /Transit dashboard/)
  assert.match(summary, /React/)
  assert.doesNotMatch(summary, /track record|increased revenue|award-winning/i)
})

test('description polishing retains source details and removes only filler wording', () => {
  assert.equal(polishDescription('• worked with a team in order to build React screens'), 'Collaborated with a team to build React screens.')
})

test('job match reports keywords found in the profile separately from missing terms', () => {
  const result = analyzeJobMatch(resume, 'We need a React developer with JavaScript, SQL, and project management skills.')
  assert.ok(result.matched.includes('react'))
  assert.ok(result.matched.includes('javascript'))
  assert.ok(result.missing.includes('sql'))
  assert.ok(result.missing.includes('project management'))
  assert.ok(result.matchPercent > 0)
})

test('skill gap recommendations only include recognized skills in the job description', () => {
  const result = analyzeSkillGaps(resume, 'React, JavaScript, SQL and AWS are helpful.')
  assert.deepEqual(result.matched, ['javascript', 'react'])
  assert.deepEqual(result.missing.map((item) => item.skill), ['aws', 'sql'])
  assert.ok(result.missing.every((item) => item.learningTopic))
})

test('cover letter draft uses resume facts and job text without fabricating employer details', () => {
  const letter = generateCoverLetter(resume, 'Frontend Engineer', 'Looking for React and SQL experience.')
  assert.match(letter, /Frontend Engineer/)
  assert.match(letter, /Northstar/)
  assert.match(letter, /React/)
  assert.doesNotMatch(letter, /Acme Corp|increased revenue by 40%/i)
})
