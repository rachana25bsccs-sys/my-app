import { useEffect, useMemo, useState } from 'react'
import { Check, Sparkles, X } from 'lucide-react'
import DashboardPage from './components/DashboardPage.jsx'
import EditorPanel from './components/EditorPanel.jsx'
import CareerTools from './components/CareerTools.jsx'
import CareerExplorer from './components/CareerExplorer.jsx'
import LandingPage from './components/LandingPage.jsx'
import ResumeLibrary from './components/ResumeLibrary.jsx'
import ResumePreview from './components/ResumePreview.jsx'
import Sidebar from './components/Sidebar.jsx'
import { resumeTemplates } from './components/TemplateGallery.jsx'
import Topbar from './components/Topbar.jsx'
import { accentColors, defaultSectionOrder, editorSections, starterResume } from './data/starterResume.js'
import { createSummarySuggestion, getAtsReadiness, getCompletion, loadActiveResumeId, loadActivity, loadResume, loadResumeLibrary, loadResumePreferences, polishDescription, saveActiveResumeId, saveActivity, saveResume, saveResumeLibrary, saveResumePreferences } from './utils/resume.js'

function createInitialLibrary() {
  const savedLibrary = loadResumeLibrary()
  if (savedLibrary?.length) return savedLibrary
  const savedResume = loadResume() || starterResume
  return [{ id: 'resume-main', title: savedResume.name || 'My resume', resume: savedResume, updatedAt: new Date().toISOString(), isDeleted: false }]
}

function createBlankResume() {
  return {
    name: '', role: '', headline: '', email: '', phone: '', location: '',
    linkedin: '', github: '', portfolio: '', summary: '', experience: [],
    internships: [], education: [], technicalSkills: [], softSkills: [],
    certifications: [], projects: [],
  }
}

export default function App() {
  const [designPreferences] = useState(() => loadResumePreferences())
  const [showBuilder, setShowBuilder] = useState(false)
  const [showDashboard, setShowDashboard] = useState(false)
  const [documents, setDocuments] = useState(createInitialLibrary)
  const [activeResumeId, setActiveResumeId] = useState(() => loadActiveResumeId() || 'resume-main')
  const [activities, setActivities] = useState(() => loadActivity())
  const [activeSection, setActiveSection] = useState('profile')
  const [accent, setAccent] = useState(() => accentColors.some((color) => color.value === designPreferences.accent) ? designPreferences.accent : accentColors[0].value)
  const [template, setTemplate] = useState(() => resumeTemplates.some((item) => item.id === designPreferences.template) ? designPreferences.template : 'modern')
  const [fontFamily, setFontFamily] = useState(() => ['DM Sans', 'Manrope', 'Georgia', 'Arial'].includes(designPreferences.fontFamily) ? designPreferences.fontFamily : 'DM Sans')
  const [sectionOrder, setSectionOrder] = useState(() => Array.isArray(designPreferences.sectionOrder) && designPreferences.sectionOrder.length === defaultSectionOrder.length && defaultSectionOrder.every((section) => designPreferences.sectionOrder.includes(section)) ? designPreferences.sectionOrder : defaultSectionOrder)
  const [zoom, setZoom] = useState(() => Number.isInteger(designPreferences.zoom) && designPreferences.zoom >= 65 && designPreferences.zoom <= 110 ? designPreferences.zoom : 85)
  const [saved, setSaved] = useState(true)
  const [suggestionVisible, setSuggestionVisible] = useState(false)

  const activeDocument = documents.find((document) => document.id === activeResumeId) || documents.find((document) => !document.isDeleted) || documents[0]
  const resume = activeDocument?.resume || starterResume
  const setResume = (update) => {
    if (!activeDocument) return
    setDocuments((current) => current.map((document) => document.id === activeDocument.id
      ? { ...document, resume: typeof update === 'function' ? update(document.resume) : update, updatedAt: new Date().toISOString() }
      : document))
  }

  useEffect(() => {
    setSaved(false)
    const timeout = window.setTimeout(() => {
      const saved = saveResume(resume)
      saveResumeLibrary(documents)
      if (activeDocument) saveActiveResumeId(activeDocument.id)
      setSaved(saved)
    }, 350)
    return () => window.clearTimeout(timeout)
  }, [resume, documents, activeDocument?.id])

  useEffect(() => {
    saveResumePreferences({ accent, template, fontFamily, sectionOrder, zoom })
  }, [accent, template, fontFamily, sectionOrder, zoom])

  const completion = useMemo(() => getCompletion(resume), [resume])
  const atsScore = useMemo(() => getAtsReadiness(resume), [resume])
  const currentIndex = editorSections.findIndex((section) => section.id === activeSection)

  const recordActivity = (title, detail) => {
    const now = new Date()
    const previous = activities[0]
    let next
    if (previous?.title === title && now.getTime() - new Date(previous.timestamp).getTime() < 60000) {
      next = [{ ...previous, detail, timestamp: now.toISOString() }, ...activities.slice(1)]
    } else {
      next = [{ id: `${now.getTime()}`, title, detail, timestamp: now.toISOString() }, ...activities].slice(0, 8)
    }
    setActivities(next)
    saveActivity(next)
  }

  const goToSection = (offset) => {
    const next = Math.min(editorSections.length - 1, Math.max(0, currentIndex + offset))
    setActiveSection(editorSections[next].id)
  }

  const suggestSummary = () => {
    setResume((current) => ({ ...current, summary: createSummarySuggestion(current) }))
    recordActivity('Resume summary drafted', 'Created a local summary from your listed education, skills, projects, and experience.')
    setSuggestionVisible(true)
    window.setTimeout(() => setSuggestionVisible(false), 3500)
  }

  const updateResume = (nextResume) => {
    setResume(nextResume)
    recordActivity('Resume updated', 'Saved changes to your resume draft.')
    setSuggestionVisible(false)
  }

  const openBuilder = (section = 'profile', selectedTemplate) => {
    setShowDashboard(false)
    setShowBuilder(true)
    setActiveSection(section)
    if (selectedTemplate) setTemplate(selectedTemplate)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const openDashboard = () => {
    setShowBuilder(false)
    setShowDashboard(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const exportResume = () => {
    openBuilder(activeSection)
    window.setTimeout(() => window.print(), 400)
  }

  const createResume = () => {
    const id = `resume-${Date.now()}`
    const document = { id, title: 'Untitled resume', resume: createBlankResume(), updatedAt: new Date().toISOString(), isDeleted: false }
    setDocuments((current) => [...current, document])
    setActiveResumeId(id)
    setShowDashboard(false)
    setShowBuilder(true)
    setActiveSection('profile')
    recordActivity('New resume created', 'Started a blank resume draft.')
  }

  const selectResume = (id) => {
    setActiveResumeId(id)
    setShowDashboard(false)
    setShowBuilder(true)
    setActiveSection('profile')
  }

  const duplicateResume = (id) => {
    const source = documents.find((document) => document.id === id)
    if (!source) return
    const duplicate = { ...source, id: `resume-${Date.now()}`, title: `${source.title} copy`, resume: JSON.parse(JSON.stringify(source.resume)), updatedAt: new Date().toISOString(), isDeleted: false }
    setDocuments((current) => [...current, duplicate])
    setActiveResumeId(duplicate.id)
    setShowDashboard(false)
    setShowBuilder(true)
    setActiveSection('profile')
    recordActivity('Resume duplicated', `Created a copy of ${source.title}.`)
  }

  const renameResume = (id, title) => {
    setDocuments((current) => current.map((document) => document.id === id ? { ...document, title, updatedAt: new Date().toISOString() } : document))
    recordActivity('Resume renamed', `Renamed a resume to ${title}.`)
  }

  const deleteResume = (id) => {
    const active = documents.find((document) => document.id === id)
    const remaining = documents.find((document) => document.id !== id && !document.isDeleted)
    setDocuments((current) => current.map((document) => document.id === id ? { ...document, isDeleted: true, updatedAt: new Date().toISOString() } : document))
    if (id === activeResumeId) {
      if (remaining) setActiveResumeId(remaining.id)
      setShowBuilder(false)
      setShowDashboard(true)
    }
    recordActivity('Resume moved to trash', `${active?.title || 'Resume'} can be restored from the trash.`)
  }

  const restoreResume = (id) => {
    setDocuments((current) => current.map((document) => document.id === id ? { ...document, isDeleted: false, updatedAt: new Date().toISOString() } : document))
    recordActivity('Resume restored', 'Restored a resume from trash.')
  }

  if (!showBuilder && !showDashboard) {
    return <LandingPage onGetStarted={() => openBuilder()} onOpenBuilder={openBuilder} onOpenDashboard={openDashboard} />
  }

  if (showDashboard) {
    return <DashboardPage
      resume={resume}
      completion={completion}
      atsScore={atsScore}
      activities={activities}
      saved={saved}
      onOpenBuilder={openBuilder}
      onSuggest={suggestSummary}
      onExport={exportResume}
      documents={documents}
      activeResumeId={activeDocument?.id}
      onCreateResume={createResume}
      onSelectResume={selectResume}
      onDuplicateResume={duplicateResume}
      onRenameResume={renameResume}
      onDeleteResume={deleteResume}
      onRestoreResume={restoreResume}
      onActivity={recordActivity}
      template={template}
      onChooseTemplate={(id) => openBuilder('profile', id)}
      fontFamily={fontFamily}
      sectionOrder={sectionOrder}
    />
  }

  return (
    <div className="app-shell" id="top">
      <Sidebar activeSection={activeSection} onSelect={setActiveSection} sections={editorSections} completion={completion} onDashboard={openDashboard} resumeTitle={activeDocument?.title || 'Untitled resume'} />
      <main className="main-area">
        <Topbar saved={saved} onExport={() => window.print()} resumeTitle={activeDocument?.title || 'Untitled resume'} />
        <div className="builder-workspace">
          <EditorPanel
            activeSection={activeSection}
            resume={resume}
            onUpdate={updateResume}
            onSuggest={suggestSummary}
            onPolish={polishDescription}
            onNext={() => goToSection(1)}
            onPrevious={() => goToSection(-1)}
            hasNext={currentIndex < editorSections.length - 1}
            hasPrevious={currentIndex > 0}
          />
          <ResumePreview resume={resume} accent={accent} setAccent={setAccent} colors={accentColors} template={template} setTemplate={setTemplate} zoom={zoom} setZoom={setZoom} fontFamily={fontFamily} setFontFamily={setFontFamily} sectionOrder={sectionOrder} onSectionOrderChange={setSectionOrder} onReset={() => { setResume(starterResume); setActiveSection('profile'); recordActivity('Resume reset', 'Restored the starter resume content.') }} />
        </div>
      </main>
      {suggestionVisible && <div className="toast-message" role="status"><span className="toast-check"><Check size={15} /></span><span><strong>Summary refreshed</strong><small>Your tailored summary is ready to edit.</small></span><Sparkles className="toast-sparkle" size={17} /><button type="button" onClick={() => setSuggestionVisible(false)} aria-label="Dismiss notification"><X size={15} /></button></div>}
    </div>
  )
}
