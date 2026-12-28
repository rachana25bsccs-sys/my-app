import { ArrowRight, BadgePlus, Check, Plus, Sparkles, Trash2, WandSparkles } from 'lucide-react'

function Field({ label, value, onChange, placeholder, type = 'text' }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input type={type} value={value || ''} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} />
    </label>
  )
}

function SectionHeading({ title, description, step }) {
  return <div className="form-section-heading"><div><h3>{title}</h3><p>{description}</p></div><span className="step-count">{String(step).padStart(2, '0')} <span>/ 08</span></span></div>
}

function ProfileEditor({ resume, updateField, onSuggest }) {
  return (
    <>
      <SectionHeading step={1} title="Let’s start with the basics" description="Make it easy for recruiters to get in touch." />
      <div className="field-grid">
        <Field label="Full name" value={resume.name} onChange={(value) => updateField('name', value)} placeholder="e.g. Alex Morgan" />
        <Field label="Professional title" value={resume.role} onChange={(value) => updateField('role', value)} placeholder="e.g. Product Designer" />
        <Field label="Professional headline" value={resume.headline} onChange={(value) => updateField('headline', value)} placeholder="A short line about the work you do" />
        <Field label="Email address" type="email" value={resume.email} onChange={(value) => updateField('email', value)} placeholder="you@example.com" />
        <Field label="Phone number" type="tel" value={resume.phone} onChange={(value) => updateField('phone', value)} placeholder="+1 (555) 000-0000" />
        <Field label="Location" value={resume.location} onChange={(value) => updateField('location', value)} placeholder="City, Country" />
        <Field label="LinkedIn profile" value={resume.linkedin} onChange={(value) => updateField('linkedin', value)} placeholder="linkedin.com/in/yourname" />
        <Field label="GitHub profile" value={resume.github} onChange={(value) => updateField('github', value)} placeholder="github.com/yourname" />
        <Field label="Portfolio website" value={resume.portfolio} onChange={(value) => updateField('portfolio', value)} placeholder="yourportfolio.com" />
      </div>
      <div className="summary-heading"><div><h4>Professional summary</h4><p>Build a grounded introduction from your resume details.</p></div><button type="button" className="ai-button" onClick={onSuggest}><WandSparkles size={15} />Generate summary</button></div>
      <label className="field summary-field"><span className="sr-only">Professional summary</span><textarea value={resume.summary} onChange={(event) => updateField('summary', event.target.value)} rows={5} maxLength={700} placeholder="Summarize your experience, strengths, and what you bring to the team..." /><span className="character-count">{resume.summary.length}/700</span></label>
      <div className="ai-tip"><Sparkles size={15} /><span><strong>Grounded writing</strong> The local assistant uses details you entered and won’t add credentials or achievements.</span></div>
    </>
  )
}

function RoleEntries({ items, onChange, kind, onPolish }) {
  const isInternship = kind === 'internship'
  const update = (index, key, value) => onChange(items.map((item, current) => current === index ? { ...item, [key]: value } : item))
  const add = () => onChange([...items, { role: '', company: '', date: '', location: '', bullets: [''] }])
  const remove = (index) => onChange(items.filter((_, current) => current !== index))
  return (
    <>
      <SectionHeading step={isInternship ? 3 : 2} title={isInternship ? 'Internships & placements' : 'Where have you made an impact?'} description={isInternship ? 'Show the skills you developed in internships and placements.' : 'Add roles and achievements. Lead with outcomes you can stand behind.'} />
      {items.length === 0 && <div className="empty-section-card"><span><BadgePlus size={19} /></span><div><strong>No {isInternship ? 'internships' : 'work experience'} added yet</strong><p>Add an entry to make this section part of your resume.</p></div></div>}
      {items.map((item, index) => (
        <div className="repeat-card" key={`${kind}-${index}`}>
          <div className="repeat-card-top"><span className="repeat-number">{String(index + 1).padStart(2, '0')} · {isInternship ? 'INTERNSHIP' : 'WORK'}</span><button type="button" className="remove-entry-button" onClick={() => remove(index)} aria-label={`Remove ${isInternship ? 'internship' : 'work experience'} entry ${index + 1}`}><Trash2 size={14} />Remove</button></div>
          <div className="field-grid">
            <Field label={isInternship ? 'Internship title' : 'Job title'} value={item.role} onChange={(value) => update(index, 'role', value)} placeholder={isInternship ? 'e.g. Software Engineering Intern' : 'e.g. Senior Product Designer'} />
            <Field label="Organization" value={item.company} onChange={(value) => update(index, 'company', value)} placeholder="Company or organization" />
            <Field label="Dates" value={item.date} onChange={(value) => update(index, 'date', value)} placeholder="2022 — Present" />
            <Field label="Location" value={item.location} onChange={(value) => update(index, 'location', value)} placeholder="City, Country" />
          </div>
          <label className="field bullet-field"><span>Achievements <small>One per line</small></span><textarea rows={4} value={(item.bullets || []).join('\n')} onChange={(event) => update(index, 'bullets', event.target.value.split('\n'))} placeholder="Describe what you did, the tools you used, or outcomes you measured." /></label>
          {item.bullets?.some((bullet) => bullet.trim()) && <button type="button" className="polish-button" onClick={() => update(index, 'bullets', onPolish(item.bullets.join('\n')).split('\n'))}><WandSparkles size={13} />Polish my wording</button>}
        </div>
      ))}
      <button type="button" className="add-item-button" onClick={add}><Plus size={16} />Add {isInternship ? 'an internship' : 'another position'}</button>
      <p className="assistant-disclaimer">Writing suggestions only rephrase your text. Review before adding them to your resume.</p>
    </>
  )
}

function EducationEditor({ education, onChange, onPolish }) {
  const update = (index, key, value) => onChange(education.map((item, current) => current === index ? { ...item, [key]: value } : item))
  const add = () => onChange([...education, { degree: '', school: '', date: '', location: '', achievements: [''] }])
  return (
    <>
      <SectionHeading step={4} title="Education that shaped you" description="Add degrees, courses, and academic achievements." />
      {education.length === 0 && <div className="empty-section-card"><span><GraduationCapIcon /></span><div><strong>No education added yet</strong><p>Add a school, qualification, or relevant course.</p></div></div>}
      {education.map((item, index) => (
        <div className="repeat-card" key={`education-${index}`}>
          <div className="repeat-card-top"><span className="repeat-number">EDUCATION {String(index + 1).padStart(2, '0')}</span><button type="button" className="remove-entry-button" onClick={() => onChange(education.filter((_, current) => current !== index))} aria-label={`Remove education entry ${index + 1}`}><Trash2 size={14} />Remove</button></div>
          <div className="field-grid">
            <Field label="Degree or qualification" value={item.degree} onChange={(value) => update(index, 'degree', value)} placeholder="e.g. BSc in Computer Science" />
            <Field label="School or institution" value={item.school} onChange={(value) => update(index, 'school', value)} placeholder="Institution name" />
            <Field label="Dates" value={item.date} onChange={(value) => update(index, 'date', value)} placeholder="2018 — 2022" />
            <Field label="Location" value={item.location} onChange={(value) => update(index, 'location', value)} placeholder="City, Country" />
          </div>
          <label className="field bullet-field"><span>Achievements & activities <small>Optional · one per line</small></span><textarea rows={2} value={(item.achievements || []).join('\n')} onChange={(event) => update(index, 'achievements', event.target.value.split('\n'))} placeholder="Relevant awards, coursework, or activities" /></label>
          {item.achievements?.some((achievement) => achievement.trim()) && <button type="button" className="polish-button" onClick={() => update(index, 'achievements', onPolish(item.achievements.join('\n')).split('\n'))}><WandSparkles size={13} />Polish my wording</button>}
        </div>
      ))}
      <button type="button" className="add-item-button" onClick={add}><Plus size={16} />Add education</button>
    </>
  )
}

function SkillListEditor({ skills, onChange, kind, onPolish }) {
  const technical = kind === 'technical'
  const update = (index, value) => onChange(skills.map((skill, current) => current === index ? value : skill))
  return (
    <>
      <SectionHeading step={technical ? 5 : 6} title={technical ? 'Technical skills' : 'Soft skills'} description={technical ? 'List tools, technologies, and role-specific capabilities.' : 'Add strengths you can support with real examples.'} />
      <div className="skills-intro"><div className="skills-icon"><Sparkles size={19} /></div><div><strong>{technical ? 'Show your craft' : 'Show how you work'}</strong><p>{technical ? 'Use clear terms that match the roles you want.' : 'Choose strengths grounded in your experience.'}</p></div></div>
      <div className="skills-editor-list">
        {skills.map((skill, index) => <label className="skill-edit-row" key={`${kind}-skill-${index}`}><span className="skill-drag">⠿</span><input aria-label={`${technical ? 'Technical' : 'Soft'} skill ${index + 1}`} value={skill} onChange={(event) => update(index, event.target.value)} placeholder={technical ? 'e.g. React, Figma, SQL' : 'e.g. Collaboration, communication'} /><Check size={16} className="skill-check" /><button type="button" aria-label={`Remove ${skill || 'skill'}`} onClick={() => onChange(skills.filter((_, current) => current !== index))}>×</button></label>)}
      </div>
      <button type="button" className="add-item-button" onClick={() => onChange([...skills, ''])}><Plus size={16} />Add a skill</button>
      {skills.length > 0 && <button type="button" className="polish-button skill-polish" onClick={() => onChange(onPolish(skills.join('\n')).split('\n'))}><WandSparkles size={13} />Polish skill wording</button>}
    </>
  )
}

function CertificationEditor({ items, onChange }) {
  const update = (index, key, value) => onChange(items.map((item, current) => current === index ? { ...item, [key]: value } : item))
  return (
    <>
      <SectionHeading step={7} title="Certifications & credentials" description="Add relevant certifications, licenses, and completed courses." />
      {items.length === 0 && <div className="empty-section-card"><span><BadgePlus size={19} /></span><div><strong>No certifications added</strong><p>This section is optional — add a credential when you have one.</p></div></div>}
      {items.map((item, index) => <div className="repeat-card" key={`certification-${index}`}><div className="repeat-card-top"><span className="repeat-number">CREDENTIAL {String(index + 1).padStart(2, '0')}</span><button type="button" className="remove-entry-button" onClick={() => onChange(items.filter((_, current) => current !== index))} aria-label={`Remove certification ${index + 1}`}><Trash2 size={14} />Remove</button></div><div className="field-grid"><Field label="Certification name" value={item.name} onChange={(value) => update(index, 'name', value)} placeholder="e.g. AWS Certified Developer" /><Field label="Issuing organization" value={item.issuer} onChange={(value) => update(index, 'issuer', value)} placeholder="Organization name" /><Field label="Issue date" value={item.date} onChange={(value) => update(index, 'date', value)} placeholder="Month YYYY" /><Field label="Credential ID or URL" value={item.credential} onChange={(value) => update(index, 'credential', value)} placeholder="Optional" /></div></div>)}
      <button type="button" className="add-item-button" onClick={() => onChange([...items, { name: '', issuer: '', date: '', credential: '' }])}><Plus size={16} />Add certification</button>
    </>
  )
}

function ProjectEditor({ items, onChange, onPolish }) {
  const update = (index, key, value) => onChange(items.map((item, current) => current === index ? { ...item, [key]: value } : item))
  return (
    <>
      <SectionHeading step={8} title="Projects & management" description="Showcase initiatives, ownership, and project outcomes." />
      {items.length === 0 && <div className="empty-section-card"><span><FileProjectIcon /></span><div><strong>No projects added yet</strong><p>Include personal, academic, or professional projects you contributed to.</p></div></div>}
      {items.map((item, index) => <div className="repeat-card" key={`project-${index}`}><div className="repeat-card-top"><span className="repeat-number">PROJECT {String(index + 1).padStart(2, '0')}</span><button type="button" className="remove-entry-button" onClick={() => onChange(items.filter((_, current) => current !== index))} aria-label={`Remove project ${index + 1}`}><Trash2 size={14} />Remove</button></div><div className="field-grid"><Field label="Project name" value={item.name} onChange={(value) => update(index, 'name', value)} placeholder="Project or initiative" /><Field label="Your role" value={item.role} onChange={(value) => update(index, 'role', value)} placeholder="e.g. Project lead, contributor" /><Field label="Dates" value={item.date} onChange={(value) => update(index, 'date', value)} placeholder="2023 — 2024" /><Field label="Link" value={item.url} onChange={(value) => update(index, 'url', value)} placeholder="Optional project URL" /></div><label className="field bullet-field"><span>Project details & achievements <small>One per line</small></span><textarea rows={3} value={(item.bullets || []).join('\n')} onChange={(event) => update(index, 'bullets', event.target.value.split('\n'))} placeholder="Describe the scope, your contribution, and outcomes you can verify." /></label>{item.bullets?.some((bullet) => bullet.trim()) && <button type="button" className="polish-button" onClick={() => update(index, 'bullets', onPolish(item.bullets.join('\n')).split('\n'))}><WandSparkles size={13} />Polish my wording</button>}</div>)}
      <button type="button" className="add-item-button" onClick={() => onChange([...items, { name: '', role: '', date: '', url: '', bullets: [''] }])}><Plus size={16} />Add project</button>
      <p className="assistant-disclaimer">Writing suggestions only rephrase your text. Review before adding them to your resume.</p>
    </>
  )
}

function GraduationCapIcon() {
  return <Sparkles size={19} />
}

function FileProjectIcon() {
  return <ArrowRight size={19} />
}

export default function EditorPanel({ activeSection, resume, onUpdate, onSuggest, onPolish, onNext, onPrevious, hasNext, hasPrevious }) {
  const sectionIndex = ['profile', 'experience', 'internships', 'education', 'technical-skills', 'soft-skills', 'certifications', 'projects'].indexOf(activeSection)
  return (
    <section className="editor-column">
      <div className="editor-title-row"><div><div className="eyebrow"><span className="eyebrow-dot" />RESUME BUILDER · STEP {sectionIndex + 1} OF 8</div><h1>Build your <span>story.</span></h1><p className="editor-subtitle">A few details now. A career-making resume next.</p></div><button type="button" className="mobile-preview-button" onClick={() => window.print()}><ArrowRight size={15} />Preview</button></div>
      <div className="editor-tabs"><button type="button" className="editor-tab active"><span className="tab-number">01</span>Content</button><button type="button" className="editor-tab" onClick={() => document.getElementById('design-controls')?.scrollIntoView({ behavior: 'smooth', block: 'center' })}><span className="tab-number">02</span>Design</button><span className="tab-progress"><span style={{ width: `${((sectionIndex + 1) / 8) * 100}%` }} /></span></div>
      <div className="editor-form" key={activeSection}>
        {activeSection === 'profile' && <ProfileEditor resume={resume} updateField={(key, value) => onUpdate({ ...resume, [key]: value })} onSuggest={onSuggest} />}
        {activeSection === 'experience' && <RoleEntries items={resume.experience} onChange={(experience) => onUpdate({ ...resume, experience })} kind="work" onPolish={onPolish} />}
        {activeSection === 'internships' && <RoleEntries items={resume.internships} onChange={(internships) => onUpdate({ ...resume, internships })} kind="internship" onPolish={onPolish} />}
        {activeSection === 'education' && <EducationEditor education={resume.education} onChange={(education) => onUpdate({ ...resume, education })} onPolish={onPolish} />}
        {activeSection === 'technical-skills' && <SkillListEditor skills={resume.technicalSkills} onChange={(technicalSkills) => onUpdate({ ...resume, technicalSkills })} kind="technical" onPolish={onPolish} />}
        {activeSection === 'soft-skills' && <SkillListEditor skills={resume.softSkills} onChange={(softSkills) => onUpdate({ ...resume, softSkills })} kind="soft" onPolish={onPolish} />}
        {activeSection === 'certifications' && <CertificationEditor items={resume.certifications} onChange={(certifications) => onUpdate({ ...resume, certifications })} />}
        {activeSection === 'projects' && <ProjectEditor items={resume.projects} onChange={(projects) => onUpdate({ ...resume, projects })} onPolish={onPolish} />}
      </div>
      <div className="editor-bottom"><button type="button" className={`previous-button ${!hasPrevious ? 'disabled' : ''}`} disabled={!hasPrevious} onClick={onPrevious}>Back</button><span className="autosave-note"><span />Your progress is saved automatically</span><button type="button" className="next-button" onClick={onNext}>{hasNext ? 'Continue' : 'Finish editing'}<ArrowRight size={16} /></button></div>
    </section>
  )
}
