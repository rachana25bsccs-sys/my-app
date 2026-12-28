import { useState } from 'react'
import { ArrowRight, Check, ClipboardCheck, FileText, GraduationCap, LoaderCircle, Search, Sparkles, Target, WandSparkles } from 'lucide-react'
import { analyzeJobMatch, analyzeSkillGaps, generateCoverLetter, generateInterviewPrep } from '../utils/resume.js'

const toolTabs = [
  { id: 'ats', label: 'ATS match', icon: Target },
  { id: 'gaps', label: 'Skill gaps', icon: Search },
  { id: 'interview', label: 'Interview prep', icon: Sparkles },
  { id: 'letter', label: 'Cover letter', icon: FileText },
]

export default function CareerTools({ resume, activeTool, onToolChange, onActivity }) {
  const [role, setRole] = useState(resume.role || '')
  const [jobDescription, setJobDescription] = useState('')
  const [match, setMatch] = useState(null)
  const [gaps, setGaps] = useState(null)
  const [questions, setQuestions] = useState([])
  const [letter, setLetter] = useState('')
  const [notice, setNotice] = useState('')

  const analyze = () => {
    if (!jobDescription.trim()) {
      setNotice('Paste a job description to compare it with your resume.')
      return
    }
    if (activeTool === 'ats') {
      setMatch(analyzeJobMatch(resume, jobDescription))
      setNotice('')
      onActivity('Job description analyzed', 'Compared resume keywords with a job description.')
    } else {
      setGaps(analyzeSkillGaps(resume, jobDescription))
      setNotice('')
      onActivity('Skill gaps reviewed', 'Checked listed skills against a job description.')
    }
  }

  const prepareInterview = () => {
    setQuestions(generateInterviewPrep(resume, role))
    setNotice('')
    onActivity('Interview prep generated', `Prepared role-based questions for ${role || resume.role || 'a target role'}.`)
  }

  const createLetter = () => {
    if (!jobDescription.trim()) {
      setNotice('Paste a job description to tailor the cover letter.')
      return
    }
    setLetter(generateCoverLetter(resume, role, jobDescription))
    setNotice('')
    onActivity('Cover letter drafted', 'Created a local draft grounded in resume details and job text.')
  }

  const ActiveIcon = toolTabs.find((tab) => tab.id === activeTool)?.icon || Target
  const isJobTool = activeTool === 'ats' || activeTool === 'gaps'
  return (
    <section className="career-tools-section" id="career-tools">
      <div className="career-tools-heading"><div><span className="panel-eyebrow">YOUR CAREER TOOLKIT</span><h2>Make your next move</h2><p>Use your resume and a target role to prepare with confidence.</p></div><span className="local-tool-badge"><ShieldIcon />LOCAL & PRIVATE</span></div>
      <div className="career-tools-card">
        <div className="career-tool-tabs" role="tablist" aria-label="Career tools">
          {toolTabs.map(({ id, label, icon: Icon }) => <button key={id} type="button" className={`career-tool-tab ${activeTool === id ? 'active' : ''}`} onClick={() => { onToolChange(id); setNotice('') }} role="tab" aria-selected={activeTool === id}><Icon size={15} />{label}</button>)}
        </div>
        <div className="career-tool-panel" role="tabpanel">
          <div className="career-tool-intro"><span className="career-tool-icon"><ActiveIcon size={18} /></span><div><h3>{activeTool === 'ats' ? 'Match your resume to a job' : activeTool === 'gaps' ? 'Find skills to build next' : activeTool === 'interview' ? 'Practice for your next interview' : 'Draft a tailored cover letter'}</h3><p>{activeTool === 'ats' ? 'See which job-description keywords already appear in your resume.' : activeTool === 'gaps' ? 'Spot recognized role skills that are not listed in your profile.' : activeTool === 'interview' ? 'Prepare questions and sample answer outlines grounded in your profile.' : 'Create an editable first draft from your resume and target job description.'}</p></div></div>

          {(activeTool === 'ats' || activeTool === 'gaps' || activeTool === 'letter') && <label className="career-input-label"><span>Job description</span><textarea rows={activeTool === 'letter' ? 5 : 6} value={jobDescription} onChange={(event) => { setJobDescription(event.target.value); setNotice('') }} placeholder="Paste the role description here to compare requirements with the information in your resume..." /></label>}
          {(activeTool === 'interview' || activeTool === 'letter') && <label className="career-input-label role-input-label"><span>Target job role</span><input value={role} onChange={(event) => setRole(event.target.value)} placeholder="e.g. Senior Product Designer" /></label>}
          {notice && <p className="career-tool-notice" role="status">{notice}</p>}

          {activeTool === 'ats' && <><button type="button" className="career-run-button" onClick={analyze}><Search size={15} />Analyze job match<ArrowRight size={14} /></button>{match && <div className="match-results"><div className="match-score-card"><span>Keyword match</span><strong>{match.matchPercent}%</strong><small>{match.matched.length} of {match.keywords.length} terms found in your resume</small></div><div className="keyword-group"><h4><Check size={14} />Matched keywords <span>{match.matched.length}</span></h4><div className="keyword-chips matched">{match.matched.length ? match.matched.map((keyword) => <span key={keyword}>{keyword}</span>) : <small>No analyzed terms matched yet.</small>}</div></div><div className="keyword-group"><h4><span className="missing-mark">+</span>Keywords to consider <span>{match.missing.length}</span></h4><div className="keyword-chips missing">{match.missing.length ? match.missing.map((keyword) => <span key={keyword}>{keyword}</span>) : <small>All extracted terms appear in your resume.</small>}</div><p>Only add a keyword if it accurately describes your skills or experience.</p></div></div>}</>}

          {activeTool === 'gaps' && <><button type="button" className="career-run-button" onClick={analyze}><Search size={15} />Analyze skill gaps<ArrowRight size={14} /></button>{gaps && <div className="gap-results"><div className="gap-summary"><strong>{gaps.missing.length}</strong><span>recognized skills from this role aren’t listed in your resume</span></div>{gaps.matched.length > 0 && <div className="keyword-group"><h4><Check size={14} />Skills already listed <span>{gaps.matched.length}</span></h4><div className="keyword-chips matched">{gaps.matched.map((skill) => <span key={skill}>{skill}</span>)}</div></div>}{gaps.missing.length > 0 ? <div className="learning-topic-list"><h4><GraduationCap size={15} />Suggested learning topics</h4>{gaps.missing.map(({ skill, learningTopic }) => <div className="learning-topic" key={skill}><span className="gap-skill">{skill}</span><span>{learningTopic}</span><ArrowRight size={13} /></div>)}</div> : <p className="all-skills-match">No gaps were found in the recognized skill catalog. Compare against the full requirements before applying.</p>}</div>}</>}

          {activeTool === 'interview' && <><button type="button" className="career-run-button" onClick={prepareInterview}><WandSparkles size={15} />Prepare interview questions<ArrowRight size={14} /></button>{questions.length > 0 && <div className="interview-results">{questions.map((item, index) => <details className="interview-question" key={item.question} open={index === 0}><summary><span>0{index + 1}</span>{item.question}<ArrowRight size={14} /></summary><div className="sample-answer"><span>GROUNDED SAMPLE OUTLINE</span><p>{item.answer}</p><small>Check every detail and personalize this outline before using it.</small></div></details>)}</div>}</>}

          {activeTool === 'letter' && <><button type="button" className="career-run-button" onClick={createLetter}><FileText size={15} />Generate cover letter draft<ArrowRight size={14} /></button>{letter && <div className="cover-letter-result"><div className="cover-letter-title"><strong>Your editable draft</strong><button type="button" onClick={() => navigator.clipboard.writeText(letter).then(() => setNotice('Draft copied to clipboard.')).catch(() => setNotice('Could not access the clipboard. Select and copy the draft manually.'))}><ClipboardCheck size={14} />Copy draft</button></div><textarea aria-label="Editable cover letter draft" value={letter} onChange={(event) => setLetter(event.target.value)} rows={13} /><small>Draft uses resume and job-description details you supplied. Review names and claims before sending.</small></div>}</>}
          <div className="career-ai-disclaimer"><Sparkles size={13} /><span>Private, local guidance — no AI provider is connected. Generated text uses your entries and the job description; verify it before use.</span></div>
        </div>
      </div>
    </section>
  )
}

function ShieldIcon() {
  return <span className="tool-shield"><Check size={11} /></span>
}
