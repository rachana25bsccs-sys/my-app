import { ArrowUpRight, Check, FileCheck2, LayoutTemplate } from 'lucide-react'

export const resumeTemplates = [
  { id: 'modern', name: 'Modern', description: 'Clean, balanced, versatile', color: '#7658e8', layout: 'single' },
  { id: 'classic', name: 'Classic', description: 'Traditional and polished', color: '#5d6676', layout: 'centered' },
  { id: 'minimal', name: 'Minimal', description: 'Quiet confidence, clear type', color: '#333b46', layout: 'minimal' },
  { id: 'executive', name: 'Executive', description: 'Leadership with presence', color: '#273f67', layout: 'sidebar' },
  { id: 'creative', name: 'Creative', description: 'A subtle splash of color', color: '#a65383', layout: 'creative' },
  { id: 'compact', name: 'Compact', description: 'More room for your story', color: '#328175', layout: 'compact' },
  { id: 'elegant', name: 'Elegant', description: 'Refined serif details', color: '#9b7656', layout: 'serif' },
  { id: 'bold', name: 'Bold', description: 'Strong hierarchy, sharp lines', color: '#5948b1', layout: 'bold' },
  { id: 'timeline', name: 'Timeline', description: 'Experience at a glance', color: '#417ca0', layout: 'timeline' },
  { id: 'clean', name: 'Clean', description: 'Simple, ATS-friendly structure', color: '#586e5e', layout: 'clean' },
]

export default function TemplateGallery({ resume, selectedTemplate, onSelect }) {
  return (
    <section className="template-gallery-section" id="resume-templates">
      <div className="career-tools-heading"><div><span className="panel-eyebrow">DESIGNED TO GET READ</span><h2>Resume templates</h2><p>Ten clean, professional layouts. Each one keeps text selectable and sections easy to scan.</p></div><span className="gallery-count"><LayoutTemplate size={15} />10 templates</span></div>
      <div className="template-gallery-grid">{resumeTemplates.map((template) => <article className={`gallery-template-card ${selectedTemplate === template.id ? 'selected' : ''}`} key={template.id}>
        <button type="button" className={`gallery-paper gallery-${template.layout}`} onClick={() => onSelect(template.id)} aria-label={`Use ${template.name} resume template`} style={{ '--gallery-accent': template.color }}>
          <div className="gallery-paper-content"><div className="gallery-paper-head"><span className="gallery-avatar">{(resume.name || 'R').slice(0, 1)}</span><div><b>{resume.name || 'Your Name'}</b><small>{resume.role || 'Professional title'}</small></div></div><div className="gallery-contact-line"><i /><i /><i /></div><div className="gallery-section-title">PROFILE</div><div className="gallery-text-lines"><i /><i /><i className="short" /></div><div className="gallery-section-title">EXPERIENCE</div><div className="gallery-experience-row"><b /><small /><i /><i className="short" /></div><div className="gallery-experience-row second"><b /><small /><i /><i className="short" /></div><div className="gallery-section-title">SKILLS</div><div className="gallery-skill-chips"><i /><i /><i /><i /></div></div>
          <span className="gallery-open"><ArrowUpRight size={16} /></span>
        </button>
        <div className="gallery-template-info"><div><h3>{template.name}</h3><p>{template.description}</p></div>{selectedTemplate === template.id ? <span className="template-selected-badge"><Check size={12} />Selected</span> : <span className="ats-friendly-badge"><FileCheck2 size={12} />ATS-friendly</span>}</div>
        <button type="button" className="gallery-use-button" onClick={() => onSelect(template.id)}>{selectedTemplate === template.id ? 'Customize template' : 'Use this template'}<ArrowUpRight size={13} /></button>
      </article>)}</div>
    </section>
  )
}
