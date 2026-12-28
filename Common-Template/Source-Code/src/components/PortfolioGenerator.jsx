import { useState } from 'react'
import { ArrowDownToLine, ArrowUpRight, Globe2, Linkedin, Mail, Monitor, Sparkles } from 'lucide-react'

const themes = [
  { id: 'violet', label: 'Violet', color: '#7658e8', surface: '#f5f2ff' },
  { id: 'navy', label: 'Navy', color: '#29466e', surface: '#edf2f8' },
  { id: 'rose', label: 'Rose', color: '#b35279', surface: '#fff1f6' },
]

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[character]))
}

function safeUrl(value) {
  const trimmed = value.trim()
  if (!trimmed) return ''
  const normalized = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`
  return /^https?:\/\//i.test(normalized) ? normalized : ''
}

export function createPortfolioHtml(resume, accent) {
  const projects = resume.projects.filter((project) => project.name).map((project) => `
    <article class="project"><p class="eyebrow">${escapeHtml(project.date)}</p><h3>${escapeHtml(project.name)}</h3>
    ${project.role ? `<p>${escapeHtml(project.role)}</p>` : ''}
    <ul>${(project.bullets || []).filter(Boolean).map((bullet) => `<li>${escapeHtml(bullet)}</li>`).join('')}</ul>
    ${safeUrl(project.url) ? `<a href="${escapeHtml(safeUrl(project.url))}" rel="noreferrer">View project ↗</a>` : ''}</article>`).join('')
  const skills = [...resume.technicalSkills, ...resume.softSkills].filter(Boolean).map((skill) => `<span>${escapeHtml(skill)}</span>`).join('')
  const socials = [
    ['LinkedIn', resume.linkedin],
    ['GitHub', resume.github],
    ['Portfolio', resume.portfolio],
  ].filter(([, value]) => safeUrl(value)).map(([label, value]) => `<a href="${escapeHtml(safeUrl(value))}" rel="noreferrer">${escapeHtml(label)} ↗</a>`).join('')
  const internships = resume.internships.filter((item) => item.role || item.company).map((item) => `<li><strong>${escapeHtml(item.role)}</strong> · ${escapeHtml(item.company)}</li>`).join('')
  const work = resume.experience.filter((item) => item.role || item.company).map((item) => `<li><strong>${escapeHtml(item.role)}</strong> · ${escapeHtml(item.company)}</li>`).join('')
  const summary = escapeHtml(resume.summary)
  const name = escapeHtml(resume.name || 'Your Name')
  const title = escapeHtml(resume.role || 'Professional')
  const email = escapeHtml(resume.email)

  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="${escapeHtml(resume.headline || title)}"><title>${name} — Portfolio</title>
<style>
:root{--accent:${accent};--ink:#1e2039;--muted:#73748a;--surface:#f7f6fb}*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;color:var(--ink);font:16px/1.7 Inter,Arial,sans-serif;background:#fff}a{color:var(--accent);text-decoration:none}.wrap{max-width:980px;margin:auto;padding:0 28px}.nav{height:74px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #eeedf3}.brand{font-weight:800;letter-spacing:-.04em}.nav-links{display:flex;gap:22px;font-size:13px}.hero{padding:105px 0 90px;background:linear-gradient(120deg,var(--surface),#fff 75%)}.eyebrow{text-transform:uppercase;letter-spacing:.13em;color:var(--accent);font-size:11px;font-weight:700}.hero h1{max-width:780px;margin:17px 0;font-size:clamp(42px,8vw,78px);line-height:1.04;letter-spacing:-.065em}.hero h1 span{color:var(--accent)}.hero p{max-width:620px;color:var(--muted)}.cta{display:inline-block;margin-top:16px;padding:12px 17px;color:#fff;background:var(--accent);border-radius:8px}.section{padding:76px 0;border-bottom:1px solid #eeedf3}.section h2{font-size:30px;letter-spacing:-.04em}.projects{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:16px}.project{padding:22px;background:#fff;border:1px solid #eae9f1;border-radius:12px}.project ul{padding-left:18px;color:var(--muted)}.skills{display:flex;flex-wrap:wrap;gap:9px}.skills span{padding:8px 11px;background:var(--surface);border-radius:99px;color:var(--accent);font-size:13px}.experience li{margin:12px 0}.footer{padding:30px 0;color:var(--muted)}@media(max-width:600px){.nav-links{gap:10px;font-size:11px}.hero{padding:70px 0}.section{padding:50px 0}.wrap{padding:0 19px}}
</style></head><body>
<header class="nav wrap"><a class="brand" href="#">${name}</a><nav class="nav-links"><a href="#about">About</a><a href="#projects">Projects</a><a href="#experience">Experience</a><a href="#contact">Contact</a></nav></header>
<main><section class="hero"><div class="wrap"><p class="eyebrow">${title}</p><h1>${name}<br><span>${escapeHtml(resume.headline || title)}</span></h1><p>${summary}</p>${email ? `<a class="cta" href="mailto:${email}">Get in touch ↗</a>` : ''}</div></section>
<section class="section wrap" id="about"><p class="eyebrow">ABOUT</p><h2>A little about my work</h2><p>${summary || 'Add a professional summary to introduce your work.'}</p><div class="skills">${skills}</div></section>
<section class="section wrap" id="projects"><p class="eyebrow">SELECTED WORK</p><h2>Projects</h2><div class="projects">${projects || '<p>Add projects in Resume Forge to show them here.</p>'}</div></section>
<section class="section wrap experience" id="experience"><p class="eyebrow">BACKGROUND</p><h2>Experience</h2><ul>${work}${internships}${!work && !internships ? '<li>Add work or internship history in Resume Forge.</li>' : ''}</ul></section>
<section class="section wrap" id="contact"><p class="eyebrow">LET’S CONNECT</p><h2>Get in touch</h2>${email ? `<a href="mailto:${email}">${email}</a>` : '<p>Add your email in Resume Forge to show a contact link.'}<p>${socials}</p></section></main>
<footer class="footer wrap">Made with Resume Forge · ${name}</footer></body></html>`
}

export default function PortfolioGenerator({ resume }) {
  const [theme, setTheme] = useState(themes[0].id)
  const selectedTheme = themes.find((item) => item.id === theme) || themes[0]
  const projects = resume.projects.filter((project) => project.name)
  const skills = [...resume.technicalSkills, ...resume.softSkills].filter(Boolean)

  const downloadPortfolio = () => {
    const blob = new Blob([createPortfolioHtml(resume, selectedTheme.color)], { type: 'text/html;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${(resume.name || 'portfolio').trim().toLowerCase().replace(/[^a-z0-9]+/g, '-')}-portfolio.html`
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <section className="portfolio-generator-section" id="portfolio-generator">
      <div className="career-tools-heading"><div><span className="panel-eyebrow">YOUR WORK, ON THE WEB</span><h2>Portfolio website generator</h2><p>Preview a personal portfolio built from your resume, projects, skills, and links.</p></div><span className="portfolio-generator-mark"><Globe2 size={18} /></span></div>
      <div className="portfolio-generator-layout">
        <div className="portfolio-preview" style={{ '--portfolio-accent': selectedTheme.color, '--portfolio-surface': selectedTheme.surface }}>
          <div className="portfolio-browser-bar"><span /><span /><span /><small>your-portfolio.site</small><Monitor size={14} /></div>
          <div className="portfolio-preview-content">
            <header><strong>{resume.name || 'Your Name'}</strong><nav><a href="#preview-about">About</a><a href="#preview-work">Work</a><a href="#preview-contact">Contact</a></nav></header>
            <section className="portfolio-preview-hero"><span>PORTFOLIO · {resume.role || 'YOUR ROLE'}</span><h3>{resume.name || 'Your Name'}<br /><i>{resume.headline || 'Your professional headline'}</i></h3><p>{resume.summary || 'Add a professional summary to introduce your work and experience.'}</p><button type="button" onClick={() => document.getElementById('preview-contact')?.scrollIntoView({ behavior: 'smooth', block: 'center' })}>Let’s connect <ArrowUpRight size={13} /></button></section>
            <section className="portfolio-preview-work" id="preview-work"><span>SELECTED WORK</span><div>{projects.slice(0, 3).map((project, index) => <article key={`${project.name}-${index}`}><i>{String(index + 1).padStart(2, '0')}</i><strong>{project.name}</strong><small>{project.role || 'Project'}</small><p>{project.bullets?.find(Boolean) || 'Add a project achievement to show details here.'}</p></article>)}{projects.length === 0 && <p>Add projects in your resume builder to show them here.</p>}</div></section>
            <footer id="preview-contact"><span><Mail size={12} />{resume.email || 'Your email'}</span>{resume.linkedin && <span><Linkedin size={12} />{resume.linkedin}</span>}<span><Sparkles size={12} />{skills.length} skills listed</span></footer>
          </div>
        </div>
        <aside className="portfolio-settings"><div><span className="panel-eyebrow">MAKE IT YOURS</span><h3>Your portfolio, your style</h3><p>We’ll use details you’ve entered. Add projects and links in the resume builder to include them.</p></div><label className="portfolio-theme-label">ACCENT THEME<select value={theme} onChange={(event) => setTheme(event.target.value)}>{themes.map((item) => <option value={item.id} key={item.id}>{item.label}</option>)}</select></label><div className="portfolio-content-checks"><span><i />{resume.name ? 'Name added' : 'Add your name'}</span><span><i />{projects.length} project{projects.length === 1 ? '' : 's'}</span><span><i />{skills.length} skill{skills.length === 1 ? '' : 's'}</span></div><button type="button" className="portfolio-download-button" onClick={downloadPortfolio}><ArrowDownToLine size={15} />Download portfolio HTML</button><small>Creates a self-contained, editable HTML file. Hosting is not included.</small></aside>
      </div>
    </section>
  )
}
