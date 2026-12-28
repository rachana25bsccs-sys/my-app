import { useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown, ChevronRight, FileCheck2, Gauge, LayoutTemplate, LockKeyhole, Menu, MousePointer2, Sparkles, UserRound, WandSparkles, X, Zap } from 'lucide-react'
import BrandIcon from './BrandIcon.jsx'

const features = [
  {
    icon: WandSparkles,
    title: 'Your story, sharpened',
    body: 'Turn your experience into a confident, compelling resume with thoughtful AI guidance.',
    tint: 'lavender',
  },
  {
    icon: LayoutTemplate,
    title: 'A design that gets noticed',
    body: 'Start with recruiter-approved layouts, then make every detail feel like you.',
    tint: 'blue',
  },
  {
    icon: Gauge,
    title: 'Know when you’re ready',
    body: 'See your resume strength improve as you add the details employers look for.',
    tint: 'pink',
  },
]

const benefits = [
  'A polished, professional resume in minutes',
  'Make every application feel personal',
  'Your work stays private in your browser',
]

function LandingNav({ onGetStarted, onOpenBuilder, onOpenDashboard }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [activeLink, setActiveLink] = useState('Home')
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="landing-nav">
      <a className="landing-brand" href="#home" aria-label="Resume Forge home">
        <span className="landing-brand-mark"><BrandIcon /></span>
        <span>Resume <span>Forge</span></span>
      </a>
      <nav className={`landing-links ${menuOpen ? 'menu-open' : ''}`} aria-label="Main navigation">
        <a className={activeLink === 'Home' ? 'active' : ''} href="#home" onClick={() => { setActiveLink('Home'); closeMenu() }}>Home</a>
        <button type="button" onClick={() => { setActiveLink('Dashboard'); closeMenu(); onOpenDashboard() }}>Dashboard</button>
        <button type="button" onClick={() => { setActiveLink('Resume Builder'); closeMenu(); onOpenBuilder() }}>Resume Builder</button>
        <a className={activeLink === 'AI Tools' ? 'active' : ''} href="#features" onClick={() => { setActiveLink('AI Tools'); closeMenu() }}>AI Tools</a>
        <a className={activeLink === 'Templates' ? 'active' : ''} href="#templates" onClick={() => { setActiveLink('Templates'); closeMenu() }}>Templates</a>
        <a className={activeLink === 'Career Hub' ? 'active' : ''} href="#benefits" onClick={() => { setActiveLink('Career Hub'); closeMenu() }}>Career Hub</a>
      </nav>
      <div className="landing-nav-actions">
        <div className="profile-menu-wrap">
          <button type="button" className={`profile-menu-button ${profileOpen ? 'open' : ''}`} onClick={() => setProfileOpen(!profileOpen)} aria-expanded={profileOpen} aria-label="Open profile menu">
            <span className="profile-avatar"><UserRound size={15} /></span><span className="profile-menu-label">Profile</span><ChevronDown size={13} />
          </button>
          {profileOpen && <div className="profile-dropdown"><div className="profile-dropdown-heading"><span className="profile-avatar"><UserRound size={15} /></span><span><strong>Welcome to Forge</strong><small>No account needed to get started</small></span></div><button type="button" onClick={() => { setProfileOpen(false); onOpenDashboard() }}>My workspace <ArrowRight size={13} /></button><button type="button" className="profile-signin" onClick={() => { setProfileOpen(false); onOpenBuilder() }}>Open resume builder <ArrowRight size={13} /></button></div>}
        </div>
        <button type="button" className="landing-nav-cta" onClick={onGetStarted}>Get started <ArrowRight size={15} /></button>
        <button type="button" className="mobile-menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
      </div>
    </header>
  )
}

function HeroResume() {
  return (
    <div className="hero-visual" aria-label="Animated preview of a professionally designed resume">
      <div className="hero-orbit hero-orbit-one" />
      <div className="hero-orbit hero-orbit-two" />
      <div className="hero-sparkle sparkle-one"><Sparkles size={19} /></div>
      <div className="hero-sparkle sparkle-two"><span>✦</span></div>
      <div className="hero-resume-card">
        <div className="hero-resume-topline"><span className="hero-doc-icon"><FileCheck2 size={15} /></span><span>YOUR RESUME</span><span className="hero-doc-menu">•••</span></div>
        <div className="hero-resume-person">
          <div className="hero-person-avatar">OR</div>
          <div><h3>Olivia Rhye</h3><p>Product Designer</p></div>
          <span className="hero-resume-badge"><Check size={11} />READY</span>
        </div>
        <div className="hero-resume-contact"><span>olivia@email.com</span><i /> <span>San Francisco, CA</span><i /> <span>oliviarhye.design</span></div>
        <div className="hero-resume-rule" />
        <div className="hero-resume-section"><span className="hero-section-icon"><span /></span><span className="hero-line long" /><span className="hero-line medium" /></div>
        <div className="hero-resume-paragraph"><i className="w-full" /><i className="w-95" /><i className="w-80" /></div>
        <div className="hero-resume-section second"><span className="hero-section-icon"><span /></span><span className="hero-line long" /></div>
        <div className="hero-job"><span className="hero-job-dot" /><div><i className="job-title" /><i className="job-company" /><div className="job-bullets"><i /><i /><i /></div></div><i className="job-date" /></div>
        <div className="hero-job"><span className="hero-job-dot" /><div><i className="job-title short" /><i className="job-company medium" /><div className="job-bullets"><i /><i /></div></div><i className="job-date short" /></div>
        <div className="hero-resume-section skills-section"><span className="hero-section-icon"><span /></span><span className="hero-line medium" /></div>
        <div className="hero-skill-pills"><i>Product design</i><i>Figma</i><i>Research</i><i>Prototyping</i></div>
      </div>
      <div className="floating-strength-card"><div className="strength-icon"><Zap size={15} fill="currentColor" /></div><div className="strength-copy"><span>Resume strength</span><strong>Looking sharp!</strong><div className="strength-progress"><i /></div></div><b>92%</b></div>
      <div className="floating-ai-card"><span className="floating-ai-icon"><WandSparkles size={15} /></span><div><strong>AI tip applied</strong><small>Impactful summary ✨</small></div><Check size={15} className="floating-ai-check" /></div>
      <div className="floating-pointer"><MousePointer2 size={24} fill="#7758e8" /></div>
    </div>
  )
}

function LandingPage({ onGetStarted, onOpenBuilder, onOpenDashboard }) {
  return (
    <div className="landing-page" id="home">
      <LandingNav onGetStarted={onGetStarted} onOpenBuilder={onOpenBuilder} onOpenDashboard={onOpenDashboard} />
      <main>
        <section className="landing-hero">
          <div className="hero-copy">
            <div className="hero-announcement"><span><Sparkles size={13} /></span>Meet your new career co-pilot <ChevronRight size={13} /></div>
            <h1>Your next chapter<br />starts with <span>a better resume.</span></h1>
            <p className="hero-description">Make your experience impossible to overlook. Build a beautiful, recruiter-ready resume with a little help from AI — and a lot more confidence.</p>
            <div className="hero-actions"><button type="button" className="hero-primary-cta" onClick={onGetStarted}>Create my resume <ArrowRight size={17} /></button><a className="hero-secondary-cta" href="#how-it-works"><span><ArrowDown size={14} /></span>See how it works</a></div>
            <div className="hero-social-proof"><div className="avatar-stack"><span>J</span><span>M</span><span>A</span><span>K</span></div><div><div className="proof-stars">★★★★★ <span>4.9/5</span></div><p>Loved by <strong>12,000+</strong> job seekers</p></div></div>
          </div>
          <HeroResume />
          <div className="hero-bottom-note"><span className="note-line" /> A little less job-search stress. A lot more you. <span className="note-line" /></div>
        </section>

        <section className="trust-strip" aria-label="Resume Forge benefits">
          <div><span className="trust-icon"><LockKeyhole size={15} /></span>Your data stays yours</div>
          <i />
          <div><span className="trust-icon"><Zap size={15} /></span>Ready in minutes</div>
          <i />
          <div><span className="trust-icon"><FileCheck2 size={15} /></span>Recruiter-approved formats</div>
          <i />
          <div><span className="trust-icon"><Sparkles size={15} /></span>AI, with your voice</div>
        </section>

        <section className="landing-features section-wrap" id="features">
          <div className="section-heading">
            <span className="section-eyebrow">A BETTER WAY TO SHOW UP</span>
            <h2>Big career energy.<br /><span>Without the busywork.</span></h2>
            <p>All the tools you need to go from “I should update my resume” to “I’m ready to apply.”</p>
          </div>
          <div className="feature-grid" id="templates">{features.map(({ icon: Icon, title, body, tint }, index) => <article className={`feature-card feature-${tint}`} key={title} style={{ '--card-delay': `${index * 100}ms` }}><span className="feature-icon"><Icon size={20} strokeWidth={1.8} /></span><span className="feature-number">0{index + 1}</span><h3>{title}</h3><p>{body}</p><a href="#how-it-works" aria-label={`Learn more about ${title}`}>Explore feature <ArrowUpRight size={14} /></a></article>)}</div>
        </section>

        <section className="how-section" id="how-it-works">
          <div className="how-inner">
            <div className="how-visual">
              <div className="how-blob" />
              <div className="how-mini-window"><div className="mini-window-bar"><i /><i /><i /><span>resume-forge.app</span></div><div className="mini-window-content"><div className="mini-window-sidebar"><b /><i /><i /><i /><i /></div><div className="mini-window-form"><span>YOUR EXPERIENCE</span><b>Make it count.</b><i /><i /><i className="short" /><div className="mini-ai-suggestion"><Sparkles size={12} /> AI-powered suggestion</div></div></div></div>
              <div className="how-floating-label"><span><Check size={15} /></span>Saved as you go</div>
            </div>
            <div className="how-copy"><span className="section-eyebrow">THOUGHTFULLY SIMPLE</span><h2>From blank page<br />to <span>“that’s so me.”</span></h2><p>No design skills. No second-guessing. Just a few simple steps between you and the kind of resume that feels as good as it looks.</p><ol className="how-steps"><li><span>01</span><div><strong>Tell us about you</strong><p>Add your experience, strengths, and what you’re looking for.</p></div></li><li><span>02</span><div><strong>Make it yours</strong><p>Pick a style, polish your story, and see your resume take shape.</p></div></li><li><span>03</span><div><strong>Go get that job</strong><p>Download your resume and apply with a little more confidence.</p></div></li></ol><button type="button" className="how-cta" onClick={onGetStarted}>Let’s build yours <ArrowRight size={16} /></button></div>
          </div>
        </section>

        <section className="benefits-section section-wrap" id="benefits">
          <div className="benefits-copy"><span className="section-eyebrow">MADE FOR YOUR NEXT MOVE</span><h2>You bring the talent.<br /><span>We’ll help with the story.</span></h2><p>Job searching is a lot. Your resume shouldn’t be. Resume Forge gives you a calmer, clearer way to show what you can do — and where you’re headed next.</p><ul>{benefits.map((benefit) => <li key={benefit}><span><Check size={13} /></span>{benefit}</li>)}</ul><button type="button" className="benefits-cta" onClick={onGetStarted}>Get started for free <ArrowRight size={16} /></button><small>No credit card. No pressure. Just a better resume.</small></div>
          <div className="benefit-art"><div className="benefit-glow" /><div className="benefit-paper"><span className="benefit-paper-mark"><Sparkles size={16} /></span><i className="benefit-paper-name" /><i className="benefit-paper-role" /><div className="benefit-paper-divider" /><i className="benefit-paper-title" /><i /><i /><i className="smaller" /><i className="benefit-paper-title second-title" /><i /><i className="smaller" /><div className="benefit-paper-tags"><b /><b /><b /></div></div><div className="benefit-stamp"><span>✦</span><strong>Made for<br />what’s next</strong></div><div className="benefit-check-card"><span><Check size={16} /></span><div><strong>Looks like you.</strong><small>Only more polished.</small></div></div></div>
        </section>

        <section className="final-cta">
          <div className="final-cta-sparkle"><Sparkles size={24} /></div><span className="section-eyebrow">YOUR NEXT CHAPTER IS WAITING</span><h2>Ready to make your<br /><span>next move?</span></h2><p>Let’s make your resume the easiest part of the job search.</p><button type="button" className="final-cta-button" onClick={onGetStarted}>Build my resume — it’s free <ArrowRight size={17} /></button><small>Free to start · Takes about 5 minutes</small>
        </section>
      </main>
      <footer className="landing-footer"><a className="landing-brand" href="#home"><span className="landing-brand-mark"><BrandIcon /></span><span>Resume <span>Forge</span></span></a><p>Made for the work you haven’t done yet.</p><span>© 2025 Resume Forge</span></footer>
    </div>
  )
}

export default LandingPage
