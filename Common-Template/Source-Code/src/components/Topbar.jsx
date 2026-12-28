import { Bell, ChevronDown, CircleHelp, Eye, Sparkles } from 'lucide-react'

function IconButton({ icon: Icon, label, className = '' }) {
  return <button type="button" aria-label={label} title={label} className={`icon-button ${className}`}><Icon size={18} strokeWidth={1.8} /></button>
}

export default function Topbar({ saved, onExport, resumeTitle }) {
  return (
    <header className="topbar">
      <div className="breadcrumbs"><span>My resumes</span><span className="crumb-slash">/</span><strong>{resumeTitle}</strong></div>
      <div className="topbar-actions">
        <span className={`save-status ${saved ? 'is-saved' : ''}`}><span className="save-dot" />{saved ? 'All changes saved' : 'Saving...'}</span>
        <IconButton icon={CircleHelp} label="Help" className="topbar-icon" />
        <IconButton icon={Bell} label="Notifications" className="topbar-icon notification-button" />
        <button type="button" className="upgrade-button"><Sparkles size={15} />Upgrade</button>
        <button type="button" className="export-button" onClick={onExport}><Eye size={16} />Preview &amp; export<ChevronDown size={15} /></button>
      </div>
    </header>
  )
}
