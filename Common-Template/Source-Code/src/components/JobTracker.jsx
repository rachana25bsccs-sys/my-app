import { useEffect, useState } from 'react'
import { BriefcaseBusiness, CalendarDays, Check, ChevronDown, MapPin, Plus, Trash2 } from 'lucide-react'

const STORAGE_KEY = 'resume-forge-applications-v1'
const statuses = ['Saved', 'Applied', 'Interview', 'Offer', 'Rejected']

function loadApplications() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : []
  } catch (error) {
    console.warn('Could not load job applications.', error)
    return []
  }
}

function saveApplications(applications) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(applications))
    return true
  } catch (error) {
    console.warn('Could not save job applications.', error)
    return false
  }
}

function emptyForm() {
  return { company: '', role: '', location: '', applicationDate: new Date().toISOString().slice(0, 10), interviewDate: '', status: 'Applied', notes: '' }
}

function formatDate(value) {
  if (!value) return 'Not scheduled'
  return new Date(`${value}T12:00:00`).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
}

export default function JobTracker({ onActivity }) {
  const [applications, setApplications] = useState(loadApplications)
  const [form, setForm] = useState(emptyForm)
  const [formOpen, setFormOpen] = useState(false)
  const [filter, setFilter] = useState('All')
  const [saveError, setSaveError] = useState(false)

  useEffect(() => {
    setSaveError(!saveApplications(applications))
  }, [applications])

  const addApplication = (event) => {
    event.preventDefault()
    const application = { ...form, id: `application-${Date.now()}`, createdAt: new Date().toISOString() }
    setApplications((current) => [application, ...current])
    setForm(emptyForm())
    setFormOpen(false)
    onActivity('Job application added', `Tracking ${application.role} at ${application.company}.`)
  }

  const updateApplication = (id, changes) => {
    setApplications((current) => current.map((application) => application.id === id ? { ...application, ...changes } : application))
    onActivity('Job application updated', 'Updated a tracked application.')
  }

  const removeApplication = (application) => {
    setApplications((current) => current.filter((item) => item.id !== application.id))
    onActivity('Job application removed', `Removed ${application.role} at ${application.company} from the tracker.`)
  }

  const shownApplications = applications.filter((application) => filter === 'All' || application.status === filter)
  const interviewCount = applications.filter((application) => application.interviewDate && application.status === 'Interview').length

  return (
    <section className="job-tracker-section" id="job-tracker">
      <div className="career-tools-heading"><div><span className="panel-eyebrow">KEEP YOUR SEARCH ORGANIZED</span><h2>Job applications</h2><p>Track roles, application dates, interviews, and outcomes in this browser.</p></div><button type="button" className="dashboard-primary-button" onClick={() => setFormOpen(!formOpen)}><Plus size={15} />Add application</button></div>
      <div className="job-tracker-summary"><span><BriefcaseBusiness size={15} /><strong>{applications.length}</strong> tracked</span><span><CalendarDays size={15} /><strong>{interviewCount}</strong> interview{interviewCount === 1 ? '' : 's'} scheduled</span><label>FILTER<select value={filter} onChange={(event) => setFilter(event.target.value)}><option>All</option>{statuses.map((status) => <option key={status}>{status}</option>)}</select></label></div>
      {saveError && <p className="job-tracker-save-error" role="status">Could not save changes in this browser. Check available local storage.</p>}
      {formOpen && <form className="job-application-form" onSubmit={addApplication}><div className="job-form-heading"><div><h3>Track a new opportunity</h3><p>Company and role are required. You can update status later.</p></div><button type="button" onClick={() => setFormOpen(false)} aria-label="Close application form">×</button></div><div className="field-grid"><label className="field"><span>Company</span><input required value={form.company} onChange={(event) => setForm({ ...form, company: event.target.value })} placeholder="Company name" /></label><label className="field"><span>Job role</span><input required value={form.role} onChange={(event) => setForm({ ...form, role: event.target.value })} placeholder="e.g. Product Designer" /></label><label className="field"><span>Location</span><input value={form.location} onChange={(event) => setForm({ ...form, location: event.target.value })} placeholder="Remote or city" /></label><label className="field"><span>Application date</span><input type="date" value={form.applicationDate} onChange={(event) => setForm({ ...form, applicationDate: event.target.value })} /></label><label className="field"><span>Interview date</span><input type="date" value={form.interviewDate} onChange={(event) => setForm({ ...form, interviewDate: event.target.value })} /></label><label className="field"><span>Status</span><select value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value })}>{statuses.map((status) => <option key={status}>{status}</option>)}</select></label></div><label className="field job-notes-field"><span>Notes <small>Optional</small></span><textarea rows={2} value={form.notes} onChange={(event) => setForm({ ...form, notes: event.target.value })} placeholder="Recruiter contact, next steps, or other reminders" /></label><button className="dashboard-primary-button" type="submit"><Check size={14} />Save application</button></form>}
      {shownApplications.length ? <div className="job-application-list">{shownApplications.map((application) => <article className="job-application-card" key={application.id}><div className="company-monogram">{application.company.slice(0, 1).toUpperCase()}</div><div className="application-main"><div className="application-title-row"><div><h3>{application.role}</h3><strong>{application.company}</strong></div><span className={`application-status status-${application.status.toLowerCase()}`}>{application.status}</span></div><div className="application-meta"><span><CalendarDays size={12} />Applied {formatDate(application.applicationDate)}</span>{application.location && <span><MapPin size={12} />{application.location}</span>}<span><CalendarDays size={12} />Interview: {formatDate(application.interviewDate)}</span></div>{application.notes && <p className="application-notes">{application.notes}</p>}<div className="application-row-actions"><label>Update status<select value={application.status} onChange={(event) => updateApplication(application.id, { status: event.target.value })}>{statuses.map((status) => <option key={status}>{status}</option>)}</select><ChevronDown size={12} /></label><button type="button" onClick={() => removeApplication(application)} aria-label={`Remove ${application.role} at ${application.company}`}><Trash2 size={13} />Remove</button></div></div></article>)}</div> : <div className="job-tracker-empty"><span><BriefcaseBusiness size={20} /></span><strong>{filter === 'All' ? 'Your job search, in one place' : `No ${filter.toLowerCase()} applications`}</strong><p>{filter === 'All' ? 'Add your first role to keep applications and interviews organized.' : 'Try a different status filter or add an application.'}</p>{filter === 'All' && <button type="button" onClick={() => setFormOpen(true)}>Add your first application <Plus size={14} /></button>}</div>}
      <p className="job-tracker-private">Application details are stored locally in this browser and are not sent to a service.</p>
    </section>
  )
}
