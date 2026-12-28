import { ChevronDown, ChevronUp, Download, FileDown, Mail, Minus, Plus, RotateCcw, Share2 } from 'lucide-react'
import { useState } from 'react'
import { resumeTemplates } from './TemplateGallery.jsx'

function Contact({ resume }) {
  return (
    <div className="resume-contact">
      {resume.email && <span>{resume.email}</span>}
      {resume.phone && <span>{resume.phone}</span>}
      {resume.location && <span>{resume.location}</span>}
      {resume.linkedin && <span>{resume.linkedin}</span>}
      {resume.github && <span>{resume.github}</span>}
      {resume.portfolio && <span>{resume.portfolio}</span>}
    </div>
  )
}

function ResumeSections({ resume, sectionOrder }) {
  const sections = {
    summary: resume.summary && <section className="resume-section"><h3>PROFILE</h3><p className="resume-summary">{resume.summary}</p></section>,
    experience: resume.experience.some((item) => item.role || item.company) && <ResumeRoleSection title="WORK EXPERIENCE" items={resume.experience} keyName="work" />,
    internships: resume.internships.some((item) => item.role || item.company) && <ResumeRoleSection title="INTERNSHIPS" items={resume.internships} keyName="internship" />,
    education: resume.education.some((item) => item.degree || item.school) && <section className="resume-section"><h3>EDUCATION</h3>{resume.education.filter((item) => item.degree || item.school).map((item, index) => <div className="resume-entry" key={`preview-education-${index}`}><div className="resume-entry-heading"><div><strong>{item.degree}</strong><span>{item.school}{item.location ? ` · ${item.location}` : ''}</span></div><time>{item.date}</time></div>{item.achievements?.filter(Boolean).length > 0 && <ul>{item.achievements.filter(Boolean).map((achievement, achievementIndex) => <li key={`education-achievement-${achievementIndex}`}>{achievement}</li>)}</ul>}</div>)}</section>,
    projects: resume.projects.some((item) => item.name) && <section className="resume-section"><h3>PROJECTS & MANAGEMENT</h3>{resume.projects.filter((item) => item.name).map((item, index) => <div className="resume-entry" key={`preview-project-${index}`}><div className="resume-entry-heading"><div><strong>{item.name}</strong><span>{item.role}{item.url ? ` · ${item.url}` : ''}</span></div><time>{item.date}</time></div>{item.bullets?.filter(Boolean).length > 0 && <ul>{item.bullets.filter(Boolean).map((bullet, bulletIndex) => <li key={`project-bullet-${bulletIndex}`}>{bullet}</li>)}</ul>}</div>)}</section>,
    certifications: resume.certifications.some((item) => item.name) && <section className="resume-section"><h3>CERTIFICATIONS</h3>{resume.certifications.filter((item) => item.name).map((item, index) => <div className="resume-entry" key={`preview-certification-${index}`}><div className="resume-entry-heading"><div><strong>{item.name}</strong><span>{item.issuer}{item.credential ? ` · ${item.credential}` : ''}</span></div><time>{item.date}</time></div></div>)}</section>,
    'technical-skills': resume.technicalSkills.length > 0 && <ResumeSkills title="TECHNICAL SKILLS" skills={resume.technicalSkills} />,
    'soft-skills': resume.softSkills.length > 0 && <ResumeSkills title="SOFT SKILLS" skills={resume.softSkills} />,
  }

  return sectionOrder.map((section) => sections[section] ? <div className="resume-ordered-section" key={section}>{sections[section]}</div> : null)
}

function ResumeRoleSection({ title, items, keyName }) {
  return <section className="resume-section"><h3>{title}</h3>{items.filter((item) => item.role || item.company).map((item, index) => <div className="resume-entry" key={`preview-${keyName}-${index}`}><div className="resume-entry-heading"><div><strong>{item.role}</strong>{item.company && <span>{item.company}{item.location ? ` · ${item.location}` : ''}</span>}</div><time>{item.date}</time></div>{item.bullets?.filter(Boolean).length > 0 && <ul>{item.bullets.filter(Boolean).map((bullet, bulletIndex) => <li key={`bullet-${keyName}-${index}-${bulletIndex}`}>{bullet}</li>)}</ul>}</div>)}</section>
}

function ResumeSkills({ title, skills }) {
  return <section className="resume-section"><h3>{title}</h3><div className="resume-skills">{skills.filter(Boolean).map((skill, index) => <span key={`${title}-${skill}-${index}`}>{skill}</span>)}</div></section>
}

function IconButton({ icon: Icon, label, onClick }) {
  return <button type="button" className="icon-button preview-icon" aria-label={label} title={label} onClick={onClick}><Icon size={15} strokeWidth={1.8} /></button>
}

const sectionLabels = {
  summary: 'Professional summary',
  experience: 'Work experience',
  internships: 'Internships',
  education: 'Education',
  projects: 'Projects & management',
  certifications: 'Certifications',
  'technical-skills': 'Technical skills',
  'soft-skills': 'Soft skills',
}

export default function ResumePreview({ resume, accent, setAccent, colors, template, setTemplate, zoom, setZoom, onReset, fontFamily, setFontFamily, sectionOrder, onSectionOrderChange }) {
  const [selectedSection, setSelectedSection] = useState(sectionOrder[0])
  const [shareMenuOpen, setShareMenuOpen] = useState(false)
  const [shareNotice, setShareNotice] = useState('')
  const selectedIndex = sectionOrder.indexOf(selectedSection)

  const createPdf = async () => {
    const { createResumePdf } = await import('../utils/resumePdf.js')
    return createResumePdf(resume, { accent, sectionOrder })
  }

  const downloadPdf = (pdf) => {
    const url = URL.createObjectURL(pdf.blob)
    const link = document.createElement('a')
    link.href = url
    link.download = pdf.fileName
    document.body.append(link)
    link.click()
    link.remove()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  const handleDownloadPdf = async () => {
    try {
      const pdf = await createPdf()
      downloadPdf(pdf)
      setShareNotice('Your selectable-text PDF has been downloaded.')
      setShareMenuOpen(false)
    } catch (error) {
      console.error('Could not export the resume PDF.', error)
      setShareNotice('Could not export the PDF. Please try again.')
    }
  }

  const handleSharePdf = async () => {
    try {
      const pdf = await createPdf()
      const file = new File([pdf.blob], pdf.fileName, { type: 'application/pdf' })
      if (navigator.share && navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], title: `${resume.name || 'My'} resume`, text: 'My resume, created with Resume Forge.' })
        setShareNotice('Your resume was shared.')
      } else {
        downloadPdf(pdf)
        setShareNotice('PDF downloaded. Attach it in Gmail or another app to share.')
      }
      setShareMenuOpen(false)
    } catch (error) {
      if (error.name === 'AbortError') return
      console.error('Could not share the resume PDF.', error)
      setShareNotice('Could not share the PDF. Please download it and try again.')
    }
  }

  const handleGmailShare = async () => {
    try {
      const subject = `${resume.name || 'My'} resume - Resume Forge`
      const body = 'Hello,\\n\\nPlease find my resume attached.'
      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      window.open(gmailUrl, '_blank', 'noopener,noreferrer')
      const pdf = await createPdf()
      downloadPdf(pdf)
      setShareNotice('PDF downloaded. Attach it to the Gmail draft before sending.')
      setShareMenuOpen(false)
    } catch (error) {
      console.error('Could not prepare the Gmail share.', error)
      setShareNotice('Could not prepare the PDF for Gmail. Please try again.')
    }
  }

  const moveSection = (offset) => {
    const targetIndex = Math.max(0, Math.min(sectionOrder.length - 1, selectedIndex + offset))
    if (targetIndex === selectedIndex) return
    const next = [...sectionOrder]
    const [item] = next.splice(selectedIndex, 1)
    next.splice(targetIndex, 0, item)
    onSectionOrderChange(next)
  }

  return (
    <section className="preview-column">
      <div className="preview-toolbar">
        <div className="preview-title"><span className="preview-live-dot" /><strong>Live preview</strong><span className="preview-page-count">1 page</span></div>
        <div className="preview-tools"><IconButton icon={RotateCcw} label="Reset resume to starter content" onClick={onReset} /><span className="toolbar-divider" /><IconButton icon={Minus} label="Zoom out" onClick={() => setZoom(Math.max(65, zoom - 5))} /><span className="zoom-label">{zoom}%</span><IconButton icon={Plus} label="Zoom in" onClick={() => setZoom(Math.min(110, zoom + 5))} /><div className="share-menu"><button type="button" className="share-menu-trigger" aria-expanded={shareMenuOpen} onClick={() => { setShareMenuOpen(!shareMenuOpen); setShareNotice('') }}><Share2 size={14} /><span>Share</span></button>{shareMenuOpen && <div className="share-menu-panel" aria-label="Share resume PDF"><button type="button" onClick={handleDownloadPdf}><FileDown size={15} />Download PDF</button><button type="button" onClick={handleSharePdf}><Share2 size={15} />More apps</button><button type="button" onClick={handleGmailShare}><Mail size={15} />Gmail</button></div>}</div><button type="button" className="download-button" onClick={() => window.print()}><Download size={15} /><span>Export</span></button></div>
      </div>
      {shareNotice && <div className="share-notice" role="status">{shareNotice}<button type="button" onClick={() => setShareNotice('')} aria-label="Dismiss share message">×</button></div>}
      <div className="paper-stage">
        <article className={`resume-paper template-${template}`} style={{ '--resume-accent': accent, '--preview-scale': zoom / 100, '--resume-font-family': fontFamily }}>
          <header className="resume-header">
            <div className="resume-name-block"><h2>{resume.name || 'Your Name'}</h2><p>{resume.role || 'Professional Title'}</p>{resume.headline && <span className="resume-headline">{resume.headline}</span>}</div>
            <Contact resume={resume} />
          </header>
          <ResumeSections resume={resume} sectionOrder={sectionOrder} />
          <div className="resume-page-number">01</div>
        </article>
      </div>
      <div className="design-controls" id="design-controls">
        <div className="design-control-group"><div className="design-label">LAYOUT</div><select className="design-select" value={template} onChange={(event) => setTemplate(event.target.value)}>{resumeTemplates.map((item) => <option value={item.id} key={item.id}>{item.name}</option>)}</select></div>
        <div className="design-control-group color-group"><div className="design-label">ACCENT COLOR</div><div className="color-picker">{colors.map((color) => <button key={color.value} type="button" className={`color-swatch ${accent === color.value ? 'selected' : ''}`} style={{ '--swatch': color.value }} onClick={() => setAccent(color.value)} aria-label={`${color.label} accent color`} aria-pressed={accent === color.value} />)}</div></div>
        <div className="design-control-group"><div className="design-label">FONT</div><select className="design-select font-select" value={fontFamily} onChange={(event) => setFontFamily(event.target.value)}><option>DM Sans</option><option>Manrope</option><option>Georgia</option><option>Arial</option></select></div>
        <div className="design-control-group order-control"><div className="design-label">SECTION ORDER</div><div className="order-control-row"><select className="design-select" aria-label="Select section to reorder" value={selectedSection} onChange={(event) => setSelectedSection(event.target.value)}>{sectionOrder.map((section) => <option value={section} key={section}>{sectionLabels[section]}</option>)}</select><button type="button" aria-label="Move section up" onClick={() => moveSection(-1)} disabled={selectedIndex <= 0}><ChevronUp size={14} /></button><button type="button" aria-label="Move section down" onClick={() => moveSection(1)} disabled={selectedIndex >= sectionOrder.length - 1}><ChevronDown size={14} /></button></div></div>
      </div>
    </section>
  )
}
