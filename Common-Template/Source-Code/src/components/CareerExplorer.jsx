import { useMemo, useState } from 'react'
import { ArrowRight, BookOpen, Compass, GraduationCap, Sparkles, Target } from 'lucide-react'

const careerPaths = [
  { role: 'Product Designer', family: 'Design', skills: ['figma', 'user research', 'product strategy', 'communication', 'prototyping'], roadmap: ['Map user journeys and practice usability testing', 'Build a component library and interactive prototype', 'Document a case study with decisions and evidence'] },
  { role: 'Frontend Developer', family: 'Engineering', skills: ['react', 'javascript', 'typescript', 'accessibility', 'css'], roadmap: ['Strengthen JavaScript and accessible HTML/CSS foundations', 'Build a React project with typed components', 'Practice testing, performance, and deployment'] },
  { role: 'Data Analyst', family: 'Data', skills: ['sql', 'python', 'tableau', 'data analysis', 'communication'], roadmap: ['Practice SQL queries, joins, and data cleaning', 'Analyze a public dataset with Python', 'Build a clear dashboard and explain its findings'] },
  { role: 'Project Manager', family: 'Operations', skills: ['project management', 'agile', 'jira', 'leadership', 'communication'], roadmap: ['Learn project scoping and delivery planning', 'Practice Agile ceremonies and risk tracking', 'Create a sample project plan and stakeholder update'] },
  { role: 'UX Researcher', family: 'Research', skills: ['user research', 'communication', 'data analysis', 'figma', 'product strategy'], roadmap: ['Practice interview guides and consent-led research', 'Run a small usability study and synthesize themes', 'Present findings with actionable evidence'] },
  { role: 'Product Manager', family: 'Product', skills: ['product strategy', 'agile', 'data analysis', 'communication', 'leadership'], roadmap: ['Practice opportunity framing and prioritization', 'Learn product metrics and experiment design', 'Write a concise roadmap and product brief'] },
]

function getResumeSkillSet(resume) {
  return new Set([...resume.technicalSkills, ...resume.softSkills].map((skill) => skill.toLocaleLowerCase().trim()).filter(Boolean))
}

export default function CareerExplorer({ resume }) {
  const [selectedRole, setSelectedRole] = useState('')
  const resumeSkills = useMemo(() => getResumeSkillSet(resume), [resume])
  const recommendations = careerPaths.map((path) => {
    const matched = path.skills.filter((skill) => resumeSkills.has(skill))
    return { ...path, matched, gaps: path.skills.filter((skill) => !resumeSkills.has(skill)), fit: Math.round((matched.length / path.skills.length) * 100) }
  }).sort((left, right) => right.fit - left.fit).slice(0, 3)
  const selected = recommendations.find((path) => path.role === selectedRole) || recommendations[0]

  return (
    <section className="career-explorer-section" id="career-paths">
      <div className="career-tools-heading"><div><span className="panel-eyebrow">YOUR NEXT CHAPTER</span><h2>Explore career paths</h2><p>Role-fit estimates are based on the skills in your current resume.</p></div><span className="career-explorer-mark"><Compass size={18} /></span></div>
      <div className="career-explorer-grid">
        <div className="career-role-list">{recommendations.map((path) => <button type="button" className={`career-role-card ${selected.role === path.role ? 'active' : ''}`} key={path.role} onClick={() => setSelectedRole(path.role)}><span className="career-role-family">{path.family}</span><strong>{path.role}</strong><span className="career-role-match"><span><i style={{ width: `${path.fit}%` }} /></span>{path.fit}% skill overlap</span><ArrowRight size={14} /></button>)}</div>
        <div className="career-roadmap-card"><div className="roadmap-heading"><span><Target size={16} /></span><div><small>PERSONALIZED ROADMAP</small><h3>{selected.role}</h3></div><span className="roadmap-fit">{selected.fit}% fit</span></div><div className="roadmap-skills"><div><strong>Skills to build</strong><span>{selected.gaps.length} suggested</span></div><div className="roadmap-skill-chips">{selected.gaps.length ? selected.gaps.map((skill) => <span key={skill}>{skill}</span>) : <span className="no-gap-tag">You list all core skills</span>}</div></div><div className="roadmap-steps"><strong><BookOpen size={14} />Learning roadmap</strong>{selected.roadmap.map((step, index) => <div className="roadmap-step" key={step}><span>{index + 1}</span><p>{step}</p></div>)}</div><div className="roadmap-note"><GraduationCap size={14} />Explore these topics at your own pace; no training provider is affiliated with this tool.</div></div>
      </div>
      <p className="career-explorer-disclaimer"><Sparkles size={13} />Suggestions are directional, based on a small built-in role catalog — not a prediction of hiring outcomes.</p>
    </section>
  )
}
