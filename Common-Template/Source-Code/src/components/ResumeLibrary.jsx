import { useState } from 'react'
import { ArchiveRestore, Copy, FilePlus2, FileText, Pencil, RotateCcw, Trash2 } from 'lucide-react'

export default function ResumeLibrary({ documents, activeId, onSelect, onCreate, onDuplicate, onRename, onDelete, onRestore }) {
  const [showTrash, setShowTrash] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [title, setTitle] = useState('')
  const visible = documents.filter((document) => Boolean(document.isDeleted) === showTrash)

  const beginRename = (document) => {
    setEditingId(document.id)
    setTitle(document.title)
  }

  const commitRename = (event) => {
    event.preventDefault()
    if (title.trim()) onRename(editingId, title.trim())
    setEditingId(null)
  }

  return (
    <section className="resume-library-section" id="resume-library">
      <div className="career-tools-heading"><div><span className="panel-eyebrow">YOUR RESUMES</span><h2>Resume library</h2><p>Autosaved drafts stay in this browser. Duplicate, rename, and restore them here.</p></div><button type="button" className="dashboard-primary-button" onClick={onCreate}><FilePlus2 size={15} />New resume</button></div>
      <div className="library-toolbar"><span>{showTrash ? 'Recently deleted' : 'Active resumes'} <b>{visible.length}</b></span><button type="button" onClick={() => setShowTrash(!showTrash)}>{showTrash ? <RotateCcw size={14} /> : <Trash2 size={14} />}{showTrash ? 'Back to library' : 'View trash'}</button></div>
      {visible.length ? <div className="resume-library-list">{visible.map((document) => <article className={`library-resume-row ${activeId === document.id ? 'current' : ''}`} key={document.id}><span className="library-document-icon"><FileText size={19} /></span><div className="library-document-copy">{editingId === document.id ? <form className="rename-resume-form" onSubmit={commitRename}><input autoFocus aria-label="Resume name" value={title} onChange={(event) => setTitle(event.target.value)} onKeyDown={(event) => event.key === 'Escape' && setEditingId(null)} /><button type="submit">Save</button></form> : <><strong>{document.title || 'Untitled resume'}</strong><span>{document.resume.role || 'Professional title not set'} · Updated {new Date(document.updatedAt).toLocaleDateString()}</span></>}</div><div className="library-row-actions">{showTrash ? <button type="button" title="Restore resume" aria-label={`Restore ${document.title}`} onClick={() => onRestore(document.id)}><ArchiveRestore size={15} /></button> : <><button type="button" title="Rename resume" aria-label={`Rename ${document.title}`} onClick={() => beginRename(document)}><Pencil size={14} /></button><button type="button" title="Duplicate resume" aria-label={`Duplicate ${document.title}`} onClick={() => onDuplicate(document.id)}><Copy size={15} /></button><button type="button" title="Move to trash" aria-label={`Move ${document.title} to trash`} onClick={() => onDelete(document.id)}><Trash2 size={15} /></button><button type="button" className="library-open-button" onClick={() => onSelect(document.id)}>{activeId === document.id ? 'Open' : 'Edit'}</button></>}</div></article>)}</div> : <div className="library-empty"><span><FileText size={19} /></span><strong>{showTrash ? 'Trash is empty' : 'No resumes here yet'}</strong><p>{showTrash ? 'Deleted resumes can be restored here.' : 'Create a resume to start building your library.'}</p>{!showTrash && <button type="button" onClick={onCreate}>Create a resume</button>}</div>}
      <p className="library-storage-note"><ArchiveRestore size={13} />Deleted drafts stay in trash until you restore them. Resume data is stored locally in this browser.</p>
    </section>
  )
}
