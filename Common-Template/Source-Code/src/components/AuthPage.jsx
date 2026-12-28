import { useState } from 'react'
import { ArrowLeft, ArrowRight, Check, Eye, EyeOff, FileText, LockKeyhole, Mail, ShieldCheck, Sparkles } from 'lucide-react'

const content = {
  signup: {
    eyebrow: 'YOUR NEXT CHAPTER STARTS HERE',
    title: 'Make room for\nwhat’s next.',
    description: 'Create your free account and build a resume that feels like you — only more polished.',
    heading: 'Create your account',
    subheading: 'Start building a resume you’re proud to share.',
    button: 'Create free account',
    switchText: 'Already have an account?',
    switchLabel: 'Log in',
  },
  login: {
    eyebrow: 'WELCOME BACK',
    title: 'Good to see\nyou again.',
    description: 'Your next opportunity is waiting. Pick up where you left off and keep moving forward.',
    heading: 'Welcome back',
    subheading: 'Log in to continue to your Resume Forge workspace.',
    button: 'Log in to your account',
    switchText: 'New to Resume Forge?',
    switchLabel: 'Create an account',
  },
  forgot: {
    eyebrow: 'LET’S GET YOU BACK IN',
    title: 'A fresh start\nis one email away.',
    description: 'Enter the email address linked to your account and we’ll help you get back to your workspace.',
    heading: 'Reset your password',
    subheading: 'We’ll send instructions to the email address on your account.',
    button: 'Send reset instructions',
    switchText: 'Remember your password?',
    switchLabel: 'Back to log in',
  },
}

export default function AuthPage({ mode, onModeChange, onBack }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [remember, setRemember] = useState(true)
  const [notice, setNotice] = useState('')
  const page = content[mode] || content.signup

  const handleSubmit = (event) => {
    event.preventDefault()
    setNotice('')
    if (mode === 'signup' && password !== confirmPassword) {
      setNotice('Your passwords don’t match. Please check and try again.')
      return
    }

    if (mode === 'forgot') {
      setNotice('Email format looks good. A password reset email will be sent once an authentication provider is connected.')
      return
    }

    setNotice('Your details passed local validation. Connect an authentication provider to securely create an account or log in.')
  }

  const switchMode = () => {
    setNotice('')
    if (mode === 'forgot') onModeChange('login')
    else onModeChange(mode === 'signup' ? 'login' : 'signup')
  }

  return (
    <main className="auth-page">
      <section className="auth-brand-panel">
        <button type="button" className="auth-back-link" onClick={onBack}><ArrowLeft size={15} />Back to home</button>
        <a className="auth-brand" href="#auth" aria-label="Resume Forge"><span><Sparkles size={18} /></span>resume<span>forge</span></a>
        <div className="auth-brand-copy">
          <div className="auth-eyebrow"><span />{page.eyebrow}</div>
          <h1>{page.title.split('\n').map((line, index) => <span key={line}>{index > 0 && <br />}{line}</span>)}</h1>
          <p>{page.description}</p>
        </div>
        <div className="auth-brand-art" aria-hidden="true">
          <div className="auth-art-glow" />
          <div className="auth-art-paper"><div className="auth-art-heading"><span /><i /><i /></div><div className="auth-art-divider" /><b /><i /><i /><i className="short" /><b className="second" /><i /><i className="short" /><div className="auth-art-tags"><span /><span /><span /></div></div>
          <div className="auth-art-note"><span><Check size={14} /></span><div><strong>Looking sharp!</strong><small>Your story, beautifully told.</small></div></div>
          <div className="auth-art-sparkle"><Sparkles size={19} /></div>
        </div>
        <div className="auth-brand-foot"><ShieldCheck size={14} />Your resume data stays private and secure.</div>
      </section>

      <section className="auth-form-panel">
        <div className="auth-form-wrap">
          <div className="auth-mobile-brand"><span><Sparkles size={16} /></span>resume<span>forge</span></div>
          <div className="auth-form-heading">
            <span className="auth-form-icon">{mode === 'forgot' ? <LockKeyhole size={19} /> : <FileText size={19} />}</span>
            <h2>{page.heading}</h2>
            <p>{page.subheading}</p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            <label className="auth-field">
              <span>Email address</span>
              <span className="auth-input-wrap"><Mail size={16} /><input type="email" name="email" value={email} onChange={(event) => { setEmail(event.target.value); setNotice('') }} placeholder="you@example.com" autoComplete="email" required /></span>
            </label>

            {mode !== 'forgot' && (
              <label className="auth-field">
                <span>Password</span>
                <span className="auth-input-wrap"><LockKeyhole size={16} /><input type={showPassword ? 'text' : 'password'} name="password" value={password} onChange={(event) => { setPassword(event.target.value); setNotice('') }} placeholder="At least 8 characters" minLength={8} autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} required /><button type="button" className="password-toggle" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? <EyeOff size={16} /> : <Eye size={16} />}</button></span>
              </label>
            )}

            {mode === 'signup' && (
              <label className="auth-field">
                <span>Confirm password</span>
                <span className="auth-input-wrap"><LockKeyhole size={16} /><input type={showConfirmPassword ? 'text' : 'password'} name="confirm-password" value={confirmPassword} onChange={(event) => { setConfirmPassword(event.target.value); setNotice('') }} placeholder="Enter your password again" minLength={8} autoComplete="new-password" required /><button type="button" className="password-toggle" onClick={() => setShowConfirmPassword(!showConfirmPassword)} aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}>{showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}</button></span>
              </label>
            )}

            {mode === 'login' && <div className="auth-form-options"><label className="remember-option"><input type="checkbox" checked={remember} onChange={(event) => setRemember(event.target.checked)} /><span>Remember me</span></label><button type="button" onClick={() => { setNotice(''); onModeChange('forgot') }}>Forgot password?</button></div>}
            {mode === 'signup' && <p className="auth-terms">By creating an account, you agree to our <a href="#terms">Terms of Service</a> and <a href="#privacy">Privacy Policy</a>.</p>}
            {notice && <div className={`auth-notice ${notice.startsWith('Your passwords') ? 'error' : ''}`} role="status">{notice}</div>}
            <button type="submit" className="auth-submit">{page.button}<ArrowRight size={16} /></button>
          </form>

          <div className="auth-mode-switch"><span>{page.switchText}</span><button type="button" onClick={switchMode}>{page.switchLabel}</button></div>
          <div className="auth-divider"><span>BUILT FOR YOUR NEXT MOVE</span></div>
          <div className="auth-assurance"><span><Check size={13} /></span><p><strong>A little help, never a shortcut.</strong><br />Your experience stays yours. We just help it shine.</p></div>
          <p className="auth-demo-note">Secure account access will be available when an authentication service is connected. This demo does not store passwords or send emails.</p>
        </div>
        <footer className="auth-footer"><span>© 2025 Resume Forge</span><a href="#privacy">Privacy</a><a href="#help">Help center</a></footer>
      </section>
    </main>
  )
}
