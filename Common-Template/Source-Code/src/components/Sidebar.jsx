import { ArrowLeft, BadgeCheck, BriefcaseBusiness, ChevronDown, CircleHelp, FileText, FolderKanban, GraduationCap, LayoutDashboard, Settings2, Sparkles, UserRound, Wrench } from 'lucide-react'
import BrandIcon from './BrandIcon.jsx'

const sectionIcons = {
  profile: UserRound,
  experience: BriefcaseBusiness,
  internships: BadgeCheck,
  education: GraduationCap,
  'technical-skills': Wrench,
  'soft-skills': Sparkles,
  certifications: BadgeCheck,
  projects: FolderKanban,
}

export default function Sidebar({ activeSection, onSelect, sections, completion, onDashboard, resumeTitle }) {
  return (
    <aside className="sidebar">
      <a className="brand-lockup" href="#top" aria-label="Resume Forge home">
        <span className="brand-mark"><BrandIcon /></span>
        <span className="brand-name">Resume <span>Forge</span></span>
      </a>
      <button className="workspace-switch" type="button">
        <span className="workspace-avatar">O</span>
        <span className="workspace-copy"><strong>Olivia&apos;s workspace</strong><small>Free plan</small></span>
        <ChevronDown size={16} />
      </button>
      <button className="back-link" type="button" onClick={onDashboard}><ArrowLeft size={16} /><span>Back to dashboard</span></button>
      <div className="sidebar-label">YOUR RESUME</div>
      <div className="resume-title-card">
        <span className="resume-file-icon"><FileText size={17} /></span>
        <span className="resume-title-copy"><strong>{resumeTitle}</strong><small>Last edited just now</small></span>
        <button type="button" className="more-button" aria-label="Resume options">···</button>
      </div>
      <div className="section-list" aria-label="Resume sections">
        {sections.map((section) => {
          const Icon = sectionIcons[section.id]
          return (
            <button type="button" key={section.id} onClick={() => onSelect(section.id)} className={`section-link ${activeSection === section.id ? 'active' : ''}`} aria-current={activeSection === section.id ? 'step' : undefined}>
              <span className="section-link-icon"><Icon size={17} strokeWidth={1.8} /></span>
              <span>{section.label}</span>
              <span className="section-short">{section.short}</span>
            </button>
          )
        })}
      </div>
      <div className="sidebar-progress">
        <div className="progress-heading"><span>Resume strength</span><strong>{completion}%</strong></div>
        <div className="progress-track"><span style={{ width: `${completion}%` }} /></div>
        <p>{completion === 100 ? 'Your resume is complete.' : 'You’re making great progress. Keep going!'}</p>
      </div>
      <div className="sidebar-bottom">
        <button type="button" className="sidebar-footer-link" onClick={onDashboard}><LayoutDashboard size={17} />Dashboard</button>
        <button type="button" className="sidebar-footer-link"><Settings2 size={17} />Settings</button>
        <button type="button" className="sidebar-footer-link"><CircleHelp size={17} />Help center</button>
        <div className="sidebar-user">
          <div className="user-avatar">OR</div>
          <div className="user-copy"><strong>Olivia Rhye</strong><small>olivia@email.com</small></div>
          <button type="button" className="more-button" aria-label="Account options">···</button>
        </div>
      </div>
    </aside>
  )
}
