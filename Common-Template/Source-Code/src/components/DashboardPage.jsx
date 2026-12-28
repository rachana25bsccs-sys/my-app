import { useState } from 'react'
import { Activity, ArrowRight, Bell, BriefcaseBusiness, Check, ChevronDown, Clock3, Download, FileText, GraduationCap, LayoutDashboard, Palette, Plus, Settings2, ShieldCheck, Sparkles, Target, WandSparkles } from 'lucide-react'
import CareerExplorer from './CareerExplorer.jsx'
import CareerTools from './CareerTools.jsx'
import JobTracker from './JobTracker.jsx'
import PortfolioGenerator from './PortfolioGenerator.jsx'
import ResumeLibrary from './ResumeLibrary.jsx'
import TemplateGallery from './TemplateGallery.jsx'
import { getAtsSuggestions } from '../utils/resume.js'

function relativeTime(timestamp) {
  const elapsedMinutes = Math.max(0, Math.floor((Date.now() - new Date(timestamp).getTime()) / 60000))
  if (elapsedMinutes < 1) return 'Just now'
  if (elapsedMinutes < 60) return `${elapsedMinutes} min ago`
  const hours = Math.floor(elapsedMinutes / 60)
  if (hours < 24) return `${hours} hr${hours === 1 ? '' : 's'} ago`
  return new Date(timestamp).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
}

function ProgressRing({ value }) {
  const radius = 32
  const circumference = 2 * Math.PI * radius
  return (
    <div className="progress-ring">
      <svg viewBox="0 0 80 80" aria-label={`${value}% complete`}>
        <circle className="ring-track" cx="40" cy="40" r={radius} />
        <circle className="ring-value" cx="40" cy="40" r={radius} style={{ strokeDasharray: circumference, strokeDashoffset: circumference * (1 - value / 100) }} />
      </svg>
      <span>{value}%</span>
    </div>
  )
}

export default function DashboardPage({ resume, completion, atsScore, activities, onOpenBuilder, onSuggest, onExport, saved, documents, activeResumeId, onCreateResume, onSelectResume, onDuplicateResume, onRenameResume, onDeleteResume, onRestoreResume, onActivity, template, onChooseTemplate }) {
  const [activeTool, setActiveTool] = useState('ats')
  const atsSuggestions = getAtsSuggestions(resume)
  const activityIcon = (title) => title.toLowerCase().includes('summary') ? Sparkles : title.toLowerCase().includes('template') ? Palette : FileText
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  const openTool = (tool) => {
    setActiveTool(tool)
    window.setTimeout(() => scrollTo('career-tools'), 0)
  }
  const listedSkills = [...resume.technicalSkills, ...resume.softSkills].filter((skill) => skill.trim())
  const experienceCount = [...resume.experience, ...resume.internships].filter((item) => item.role || item.company).length
  const stats = [
    { label: 'Resume strength', value: `${completion}%`, note: 'profile completeness', icon: Sparkles, tone: 'purple' },
    { label: 'ATS readiness', value: `${atsScore}%`, note: 'estimated, based on your content', icon: Target, tone: 'blue' },
    { label: 'Experience', value: experienceCount, note: 'work and internship entries', icon: BriefcaseBusiness, tone: 'pink' },
    { label: 'Skills added', value: listedSkills.length, note: 'technical and soft skills', icon: GraduationCap, tone: 'green' },
  ]

  return (
    <div className="dashboard-shell">
      <aside className="dashboard-sidebar">
        <a className="brand-lockup" href="#dashboard" aria-label="Resume Forge dashboard"><span className="brand-mark"><Sparkles size={18} /></span><span className="brand-name">resume<span>forge</span></span></a>
        <div className="dashboard-workspace-label">WORKSPACE</div>
        <button type="button" className="dashboard-nav-link active"><LayoutDashboard size={17} />Dashboard</button>
        <button type="button" className="dashboard-nav-link" onClick={() => scrollTo('resume-library')}><FileText size={17} />My resumes<span className="dashboard-nav-count">{documents.filter((document) => !document.isDeleted).length}</span></button>
        <div className="dashboard-sidebar-label">TOOLS</div>
        <button type="button" className="dashboard-nav-link" onClick={() => openTool('ats')}><Target size={17} />ATS analyzer</button>
        <button type="button" className="dashboard-nav-link" onClick={() => openTool('interview')}><WandSparkles size={17} />AI assistant</button>
        <button type="button" className="dashboard-nav-link" onClick={() => scrollTo('resume-templates')}><Palette size={17} />Templates</button>
        <button type="button" className="dashboard-nav-link" onClick={() => scrollTo('career-paths')}><Activity size={17} />Career hub</button>
        <button type="button" className="dashboard-nav-link" onClick={() => scrollTo('job-tracker')}><BriefcaseBusiness size={17} />Applications</button>
        <button type="button" className="dashboard-nav-link" onClick={() => scrollTo('portfolio-generator')}><FileText size={17} />Portfolio</button>
        <div className="dashboard-sidebar-footer">
          <button type="button" className="dashboard-nav-link"><Settings2 size={17} />Settings</button>
          <div className="dashboard-profile"><span className="dashboard-user-avatar">{(resume.name || 'U').slice(0, 1).toUpperCase()}</span><div><strong>{resume.name || 'Your profile'}</strong><small>Personal workspace</small></div><ChevronDown size={14} /></div>
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-topbar"><div className="dashboard-breadcrumb">Workspace <span>/</span> <strong>Dashboard</strong></div><div className="dashboard-top-actions"><span className={`dashboard-save-state ${saved ? 'saved' : ''}`}><i />{saved ? 'All changes saved' : 'Saving...'}</span><button type="button" className="dashboard-notification" aria-label="Notifications"><Bell size={17} /><i /></button><button type="button" className="dashboard-user-menu"><span className="dashboard-user-avatar">{(resume.name || 'U').slice(0, 1).toUpperCase()}</span><ChevronDown size={14} /></button></div></header>

        <div className="dashboard-content">
          <section className="dashboard-welcome">
            <div><div className="dashboard-date-label"><span />YOUR CAREER SPACE</div><h1>Welcome back, <span>{resume.name.split(' ')[0] || 'there'}.</span></h1><p>Your next opportunity is closer than you think. Here’s where you’re at.</p></div>
            <button type="button" className="dashboard-primary-button" onClick={() => onOpenBuilder('profile')}><Plus size={16} />Continue building<ArrowRight size={15} /></button>
          </section>

          <section className="dashboard-stat-grid" aria-label="Resume statistics">
            {stats.map(({ label, value, note, icon: Icon, tone }) => <article className={`dashboard-stat-card tone-${tone}`} key={label}><div className="stat-top"><span className="stat-icon"><Icon size={17} /></span><span className="stat-menu">•••</span></div><div className="stat-value">{value}</div><div className="stat-label">{label}</div><div className="stat-note">{note}</div></article>)}
          </section>

          <div className="dashboard-main-grid">
            <div className="dashboard-left-stack">
              <section className="dashboard-panel resume-overview">
                <div className="dashboard-panel-heading"><div><span className="panel-eyebrow">YOUR PROGRESS</span><h2>Resume overview</h2></div><button type="button" className="quiet-link" onClick={() => onOpenBuilder('profile')}>Edit resume<ArrowRight size={13} /></button></div>
                <div className="overview-content"><div className="overview-resume-icon"><FileText size={21} /></div><div className="overview-copy"><strong>{resume.name || 'Untitled resume'}</strong><span>{resume.role || 'Add a professional title'} <i /> Last edited {activities[0] ? relativeTime(activities[0].timestamp) : 'when you start editing'}</span><div className="overview-tags"><span className="resume-status-tag"><i />{completion === 100 ? 'Ready to share' : 'In progress'}</span><span className="overview-template-tag">{template[0].toUpperCase() + template.slice(1)} template</span></div></div><ProgressRing value={completion} /></div>
                <div className="overview-progress-line"><div><span style={{ width: `${completion}%` }} /></div><span>{completion}% complete</span></div>
                <button type="button" className="resume-overview-button" onClick={() => onOpenBuilder('profile')}>Continue where you left off<ArrowRight size={15} /></button>
              </section>

              <section className="dashboard-panel activity-panel">
                <div className="dashboard-panel-heading"><div><span className="panel-eyebrow">YOUR WORKSPACE</span><h2>Recent activity</h2></div><span className="activity-clock"><Clock3 size={14} />Live</span></div>
                {activities.length ? <div className="activity-list">{activities.slice(0, 4).map((activity) => { const Icon = activityIcon(activity.title); return <div className="activity-row" key={activity.id}><span className="activity-row-icon"><Icon size={15} /></span><span className="activity-row-copy"><strong>{activity.title}</strong><small>{activity.detail}</small></span><time>{relativeTime(activity.timestamp)}</time></div> })}</div> : <div className="activity-empty"><span><Activity size={18} /></span><div><strong>Your activity will show up here</strong><p>Edits, AI suggestions, and resume updates will appear as you work.</p></div></div>}
              </section>
            </div>

            <div className="dashboard-right-stack">
              <section className="ats-card">
                <div className="ats-card-top"><span className="ats-icon"><Target size={17} /></span><span className="ats-estimate-label">LOCAL ESTIMATE</span></div><span className="ats-eyebrow">ATS READINESS</span><div className="ats-score-row"><strong>{atsScore}</strong><span>/ 100</span><span className="ats-score-pill">{atsScore >= 80 ? 'Strong start' : atsScore >= 55 ? 'Getting there' : 'Room to grow'}</span></div><div className="ats-meter"><span style={{ width: `${atsScore}%` }} /></div><p className="ats-disclaimer">A content checklist estimate — not a scan against a specific job description.</p>
                <div className="ats-suggestions"><div className="suggestions-heading"><strong>Suggested next steps</strong><span>{atsSuggestions.length || '✓'}</span></div>{atsSuggestions.length ? atsSuggestions.map((suggestion, index) => <button type="button" className="ats-suggestion" key={suggestion} onClick={() => onOpenBuilder(index === 0 && suggestion.toLowerCase().includes('skill') ? 'technical-skills' : suggestion.toLowerCase().includes('experience') || suggestion.toLowerCase().includes('outcomes') ? 'experience' : 'profile')}><span>{index + 1}</span>{suggestion}<ArrowRight size={13} /></button>) : <div className="ats-all-done"><Check size={14} />All checklist items are covered.</div>}</div>
              </section>

              <section className="dashboard-panel quick-actions-panel"><div className="dashboard-panel-heading"><div><span className="panel-eyebrow">MAKE YOUR NEXT MOVE</span><h2>Quick actions</h2></div></div><div className="quick-action-list"><button type="button" onClick={() => onOpenBuilder('profile')}><span className="quick-action-icon violet"><FileText size={16} /></span><span><strong>Edit my resume</strong><small>Keep your story up to date</small></span><ArrowRight size={15} /></button><button type="button" onClick={onSuggest}><span className="quick-action-icon blue"><WandSparkles size={16} /></span><span><strong>Refresh my summary</strong><small>Use details you have entered</small></span><ArrowRight size={15} /></button><button type="button" onClick={() => scrollTo('resume-templates')}><span className="quick-action-icon pink"><Palette size={16} /></span><span><strong>Explore templates</strong><small>Choose from 10 resume styles</small></span><ArrowRight size={15} /></button><button type="button" onClick={onExport}><span className="quick-action-icon green"><Download size={16} /></span><span><strong>Export as PDF</strong><small>Print or save your resume</small></span><ArrowRight size={15} /></button></div></section>
            </div>
          </div>
          <div className="dashboard-feature-sections">
            <ResumeLibrary documents={documents} activeId={activeResumeId} onSelect={onSelectResume} onCreate={onCreateResume} onDuplicate={onDuplicateResume} onRename={onRenameResume} onDelete={onDeleteResume} onRestore={onRestoreResume} />
            <CareerTools resume={resume} activeTool={activeTool} onToolChange={setActiveTool} onActivity={onActivity} />
            <CareerExplorer resume={resume} />
            <TemplateGallery resume={resume} selectedTemplate={template} onSelect={onChooseTemplate} />
            <JobTracker onActivity={onActivity} />
            <PortfolioGenerator resume={resume} />
          </div>
          <footer className="dashboard-footer"><span><ShieldCheck size={14} />Your resume is saved privately in this browser.</span><span>Resume Forge <i /> Built for what’s next</span></footer>
        </div>
      </main>
    </div>
  )
}
