import test from 'node:test'
import assert from 'node:assert/strict'
import { createResumePdf } from './resumePdf.js'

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
  summary: 'A practical frontend developer who builds accessible interfaces.',
  experience: [],
  internships: [],
  education: [],
  technicalSkills: ['React', 'JavaScript'],
  softSkills: ['Communication'],
  certifications: [],
  projects: [],
}

test('resume PDF is a selectable-text A4 document with a safe filename', async () => {
  const result = createResumePdf(resume)
  const bytes = new Uint8Array(await result.blob.arrayBuffer())
  assert.equal(result.blob.type, 'application/pdf')
  assert.equal(result.fileName, 'resume-forge-taylor-chen.pdf')
  assert.equal(result.pageCount, 1)
  assert.equal(new TextDecoder().decode(bytes.slice(0, 5)), '%PDF-')
  assert.ok(bytes.length > 1000)
})

test('resume PDF flows onto additional A4 pages when experience is long', () => {
  const longResume = {
    ...resume,
    experience: [{
      role: 'Engineer',
      company: 'Example Studio',
      date: '2020 — Present',
      location: 'Remote',
      bullets: Array.from({ length: 60 }, (_, index) => `Delivered feature ${index + 1} with measurable improvements for customers and teammates.`),
    }],
  }

  const result = createResumePdf(longResume)
  assert.ok(result.pageCount > 1)
})
