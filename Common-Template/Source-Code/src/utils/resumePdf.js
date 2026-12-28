import { jsPDF } from 'jspdf'
import { defaultSectionOrder } from '../data/starterResume.js'

const pageMargin = 18
const bottomMargin = 18

function plainText(value) {
  return String(value || '').replace(/\s+/g, ' ').trim()
}

function hexToRgb(value, fallback = [118, 88, 232]) {
  const match = /^#?([0-9a-f]{6})$/i.exec(value || '')
  if (!match) return fallback
  const number = Number.parseInt(match[1], 16)
  return [(number >> 16) & 255, (number >> 8) & 255, number & 255]
}

function safeFilename(name) {
  const slug = plainText(name)
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/gi, '-')
    .replace(/^-|-$/g, '')
    .toLowerCase()
  return `resume-forge-${slug || 'resume'}.pdf`
}

export function createResumePdf(resume, { accent, sectionOrder } = {}) {
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4', compress: true })
  const pageWidth = pdf.internal.pageSize.getWidth()
  const pageHeight = pdf.internal.pageSize.getHeight()
  const contentWidth = pageWidth - pageMargin * 2
  const accentRgb = hexToRgb(accent)
  let y = pageMargin

  pdf.setProperties({
    title: `${plainText(resume.name) || 'Resume'} | Resume Forge`,
    subject: 'Professional resume',
    creator: 'Resume Forge',
  })

  const nextPage = () => {
    pdf.addPage()
    y = pageMargin
  }

  const write = (value, { fontSize = 9, fontStyle = 'normal', color = [47, 49, 72], indent = 0, spacing = 1.4 } = {}) => {
    const text = plainText(value)
    if (!text) return

    pdf.setFont('helvetica', fontStyle)
    pdf.setFontSize(fontSize)
    const lines = pdf.splitTextToSize(text, contentWidth - indent)
    const lineHeight = fontSize * 0.44
    let remainingLines = lines

    while (remainingLines.length) {
      const availableLines = Math.floor((pageHeight - bottomMargin - y) / lineHeight)
      if (availableLines <= 0) {
        nextPage()
        continue
      }

      const currentLines = remainingLines.slice(0, availableLines)
      pdf.setTextColor(...color)
      pdf.text(currentLines, pageMargin + indent, y)
      y += currentLines.length * lineHeight
      remainingLines = remainingLines.slice(currentLines.length)

      if (remainingLines.length) nextPage()
    }

    y += spacing
  }

  const startSection = (title) => {
    if (y + 10 > pageHeight - bottomMargin) nextPage()
    y += 2
    write(title.toUpperCase(), { fontSize: 10, fontStyle: 'bold', color: accentRgb, spacing: 1.5 })
  }

  const writeBullets = (items) => {
    items?.filter(Boolean).forEach((item) => write(`- ${item}`, { fontSize: 8.8, indent: 2, spacing: 1.1 }))
  }

  const writeRoleEntries = (items) => {
    items.filter((item) => item.role || item.company).forEach((item) => {
      write(item.role || item.company, { fontSize: 10, fontStyle: 'bold', spacing: 0.6 })
      write([item.company, item.location, item.date].filter(Boolean).join(' | '), { fontSize: 8.5, color: [104, 106, 125], spacing: 1.2 })
      writeBullets(item.bullets)
      y += 1
    })
  }

  const writeEducation = (items) => {
    items.filter((item) => item.degree || item.school).forEach((item) => {
      write(item.degree || item.school, { fontSize: 10, fontStyle: 'bold', spacing: 0.6 })
      write([item.school, item.location, item.date].filter(Boolean).join(' | '), { fontSize: 8.5, color: [104, 106, 125], spacing: 1.2 })
      writeBullets(item.achievements)
      y += 1
    })
  }

  const writeProjects = (items) => {
    items.filter((item) => item.name).forEach((item) => {
      write(item.name, { fontSize: 10, fontStyle: 'bold', spacing: 0.6 })
      write([item.role, item.date, item.url].filter(Boolean).join(' | '), { fontSize: 8.5, color: [104, 106, 125], spacing: 1.2 })
      writeBullets(item.bullets)
      y += 1
    })
  }

  const writeCertifications = (items) => {
    items.filter((item) => item.name).forEach((item) => {
      write(item.name, { fontSize: 9.5, fontStyle: 'bold', spacing: 0.6 })
      write([item.issuer, item.credential, item.date].filter(Boolean).join(' | '), { fontSize: 8.5, color: [104, 106, 125], spacing: 1.2 })
    })
  }

  pdf.setFont('helvetica', 'bold')
  pdf.setFontSize(22)
  pdf.setTextColor(32, 33, 61)
  pdf.text(plainText(resume.name) || 'Your Name', pageMargin, y)
  y += 9

  if (resume.role) {
    pdf.setFont('helvetica', 'bold')
    pdf.setFontSize(11)
    pdf.setTextColor(...accentRgb)
    pdf.text(plainText(resume.role), pageMargin, y)
    y += 5.5
  }

  write(resume.headline, { fontSize: 9, color: [80, 81, 103], spacing: 2 })
  write([resume.email, resume.phone, resume.location, resume.linkedin, resume.github, resume.portfolio].filter(Boolean).join(' | '), {
    fontSize: 8,
    color: [92, 94, 115],
    spacing: 2,
  })

  pdf.setDrawColor(...accentRgb)
  pdf.setLineWidth(0.7)
  pdf.line(pageMargin, y, pageWidth - pageMargin, y)
  y += 5

  const sections = {
    summary: () => {
      if (resume.summary) {
        startSection('Professional Summary')
        write(resume.summary, { fontSize: 9, spacing: 1.5 })
      }
    },
    experience: () => {
      if (resume.experience.some((item) => item.role || item.company)) {
        startSection('Work Experience')
        writeRoleEntries(resume.experience)
      }
    },
    internships: () => {
      if (resume.internships.some((item) => item.role || item.company)) {
        startSection('Internships')
        writeRoleEntries(resume.internships)
      }
    },
    education: () => {
      if (resume.education.some((item) => item.degree || item.school)) {
        startSection('Education')
        writeEducation(resume.education)
      }
    },
    projects: () => {
      if (resume.projects.some((item) => item.name)) {
        startSection('Projects & Management')
        writeProjects(resume.projects)
      }
    },
    certifications: () => {
      if (resume.certifications.some((item) => item.name)) {
        startSection('Certifications')
        writeCertifications(resume.certifications)
      }
    },
    'technical-skills': () => {
      if (resume.technicalSkills.some(Boolean)) {
        startSection('Technical Skills')
        write(resume.technicalSkills.filter(Boolean).join(', '), { fontSize: 9 })
      }
    },
    'soft-skills': () => {
      if (resume.softSkills.some(Boolean)) {
        startSection('Soft Skills')
        write(resume.softSkills.filter(Boolean).join(', '), { fontSize: 9 })
      }
    },
  }

  ;(sectionOrder || defaultSectionOrder).forEach((section) => sections[section]?.())

  const pageCount = pdf.getNumberOfPages()
  for (let page = 1; page <= pageCount; page += 1) {
    pdf.setPage(page)
    pdf.setFont('helvetica', 'normal')
    pdf.setFontSize(7.5)
    pdf.setTextColor(135, 136, 153)
    pdf.text(`Resume Forge  |  ${page} of ${pageCount}`, pageWidth - pageMargin, pageHeight - 8, { align: 'right' })
  }

  return {
    blob: pdf.output('blob'),
    fileName: safeFilename(resume.name),
    pageCount,
  }
}
