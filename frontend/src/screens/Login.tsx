import { useState } from 'react'
import type { NavFn } from '../types'
import { IcoEye, IcoEyeOff } from '../components/Icons'
import { createUser, loginUser} from '../services/api'

const SKILL_CATEGORIES = ['Design','Tech','Business','Lifestyle','Languages','Fitness']

export default function Login({ navigate }: { navigate: NavFn }) {
  const [tab, setTab] = useState<'login' | 'register'>('login')
  const [showPw, setShowPw] = useState(false)
  const [step, setStep] = useState(1) // register step
  const [form, setForm] = useState({ email: '', password: '', name: '', teaches: '', learns: '' })

  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }))
  const handleLogin = async () => {
  try {
    const loggedInUser = await loginUser(form.email, form.password)

    console.log("Logged in user:", loggedInUser)

    localStorage.setItem(
      "currentUser",
      JSON.stringify(loggedInUser)
    )

    window.dispatchEvent(new Event('currentUserChanged'))

    
    console.log(
      "Saved currentUser:",
      localStorage.getItem("currentUser")
    )

    navigate('dashboard')
  } catch (error) {
    alert('Invalid email or password')
  }
}
  
  const handleNext = () => setStep(s => s + 1)
  const handleRegisterDone = async () => {
  try {
    const newUser = await createUser({
      name: form.name,
      email: form.email,
      password: form.password,
      joinDate: new Date().toISOString().split('T')[0],
      status: 'ACTIVE',
    })

    localStorage.setItem(
      'currentUser',
      JSON.stringify(newUser)
    )

    console.log('Registered user:', newUser)

    navigate('dashboard')
  } catch (error) {
    console.error('Registration failed:', error)
    alert('Registration failed. Please try again.')
  }
}
  return (
    <div className="min-h-screen flex" style={{ background: 'var(--bg)' }}>

      {/* Left panel: brand / illustration */}
      <div
        className="hidden lg:flex flex-col justify-between p-12 flex-shrink-0"
        style={{ width: 480, background: 'linear-gradient(155deg, var(--navy) 0%, #312E81 100%)', position: 'relative', overflow: 'hidden' }}
      >
        {/* Background blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute rounded-full" style={{ width: 300, height: 300, top: -80, right: -80, background: 'radial-gradient(circle, rgba(124,92,255,0.4), transparent 70%)' }} />
          <div className="absolute rounded-full" style={{ width: 200, height: 200, bottom: 100, left: -50, background: 'radial-gradient(circle, rgba(6,182,212,0.3), transparent 70%)' }} />
        </div>

        {/* Logo */}
        <div className="flex items-center gap-3 relative z-10">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl"
            style={{ background: 'rgba(255,255,255,0.15)' }}>🚇</div>
          <div>
            <div className="font-bold text-xl text-white">SkillsBridge</div>
            <div className="text-xs" style={{ color: 'rgba(255,255,255,0.5)' }}>Learn. Teach. Connect.</div>
          </div>
        </div>

        {/* Centre illustration */}
        <div className="flex-1 flex flex-col items-center justify-center relative z-10">
          {/* Metro line mini */}
          <div className="relative flex items-center justify-center gap-4 my-8">
            {['👤','🔍','🤝','🚇','📖','🎓','👑'].map((ico, i) => (
              <div key={i}
                className={`w-10 h-10 rounded-full flex items-center justify-center text-lg ${i < 4 ? 'animate-pulse-station' : ''}`}
                style={{
                  background: i < 3 ? 'var(--primary)' : i === 3 ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.08)',
                  border: i === 3 ? '2px solid #fff' : 'none',
                  boxShadow: i < 3 ? '0 0 12px rgba(124,92,255,0.6)' : 'none',
                }}
              >
                {ico}
              </div>
            ))}
          </div>

          <h2 className="text-3xl font-bold text-white text-center mb-4">Welcome Back! 🎉</h2>
          <p className="text-center text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.6)', maxWidth: 320 }}>
            Continue your learning journey. Every session brings you closer to your next station.
          </p>

          {/* Benefit list */}
          <div className="mt-8 space-y-3 w-full max-w-xs">
            {['Exchange skills for FREE','Learn from verified members','Track your Metro Journey','Earn Skill Cards'].map(b => (
              <div key={b} className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] flex-shrink-0"
                  style={{ background: 'var(--primary)' }}>✓</div>
                <span className="text-sm" style={{ color: 'rgba(255,255,255,0.7)' }}>{b}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom quote */}
        <div className="relative z-10 p-4 rounded-2xl" style={{ background: 'rgba(255,255,255,0.08)' }}>
          <p className="text-sm italic" style={{ color: 'rgba(255,255,255,0.7)' }}>
            "The best way to learn is to teach what you know."
          </p>
          <p className="text-xs mt-2" style={{ color: 'rgba(255,255,255,0.4)' }}>— SkillsBridge Community</p>
        </div>
      </div>

      {/* Right panel: form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md animate-page">

          {/* Tabs */}
          <div className="tab-bar mb-8">
            <button className={`tab-item ${tab === 'login' ? 'active' : ''}`} onClick={() => { setTab('login'); setStep(1) }}>
              Login
            </button>
            <button className={`tab-item ${tab === 'register' ? 'active' : ''}`} onClick={() => { setTab('register'); setStep(1) }}>
              Sign Up
            </button>
          </div>

          {tab === 'login' ? (
            /* ── Login Form ── */
            <div>
              <h1 className="text-2xl font-bold mb-2" style={{ color: 'var(--navy)' }}>Welcome back! 👋</h1>
              <p className="text-sm mb-8" style={{ color: 'var(--muted)' }}>Continue your learning journey</p>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--navy)' }}>Email</label>
                  <input
                    type="email"
                    className="input-field"
                    placeholder="Enter your email"
                    value={form.email}
                    onChange={e => set('email', e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--navy)' }}>Password</label>
                  <div className="relative">
                    <input
                      type={showPw ? 'text' : 'password'}
                      className="input-field pr-10"
                      placeholder="Enter your password"
                      value={form.password}
                      onChange={e => set('password', e.target.value)}
                    />
                    <button
                      type="button"
                      className="absolute right-3 top-1/2 -translate-y-1/2"
                      style={{ color: 'var(--muted)' }}
                      onClick={() => setShowPw(!showPw)}
                    >
                      {showPw ? <IcoEyeOff size={18} /> : <IcoEye size={18} />}
                    </button>
                  </div>
                  <div className="text-right mt-1">
                    <button className="text-xs font-medium hover:underline" style={{ color: 'var(--primary)' }}>
                      Forgot password?
                    </button>
                  </div>
                </div>
              </div>

              <button className="btn btn-primary w-full mt-6 justify-center" onClick={handleLogin}>
                Login
              </button>

              <p className="text-center text-sm mt-6" style={{ color: 'var(--muted)' }}>
                New here?{' '}
                <button className="font-semibold hover:underline" style={{ color: 'var(--primary)' }}
                  onClick={() => setTab('register')}>
                  Create a free account
                </button>
              </p>
            </div>
          ) : (
            /* ── Register Form ── */
            <div>
              {/* Step indicator */}
              <div className="flex items-center gap-2 mb-6">
                {[1,2,3].map(s => (
                  <div key={s} className={`flex items-center gap-2 ${s < 3 ? 'flex-1' : ''}`}>
                    <div
                      className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 transition-all"
                      style={{
                        background: step >= s ? 'var(--primary)' : 'var(--border)',
                        color: step >= s ? '#fff' : 'var(--muted)',
                      }}
                    >
                      {step > s ? '✓' : s}
                    </div>
                    {s < 3 && (
                      <div className="flex-1 h-0.5 rounded" style={{ background: step > s ? 'var(--primary)' : 'var(--border)' }} />
                    )}
                  </div>
                ))}
              </div>

              {step === 1 && (
                <div className="animate-page">
                  <h1 className="text-2xl font-bold mb-2" style={{ color: 'var(--navy)' }}>Create your account 🎉</h1>
                  <p className="text-sm mb-6" style={{ color: 'var(--muted)' }}>Join 1,248 learners already on their journey</p>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--navy)' }}>Full Name</label>
                      <input className="input-field" placeholder="e.g. Asha Pradhan" value={form.name} onChange={e => set('name', e.target.value)} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--navy)' }}>Email</label>
                      <input type="email" className="input-field" placeholder="your@email.com" value={form.email} onChange={e => set('email', e.target.value)} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--navy)' }}>Password</label>
                      <div className="relative">
                        <input type={showPw ? 'text' : 'password'} className="input-field pr-10" placeholder="Min 8 characters" value={form.password} onChange={e => set('password', e.target.value)} />
                        <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--muted)' }} onClick={() => setShowPw(!showPw)}>
                          {showPw ? <IcoEyeOff size={18} /> : <IcoEye size={18} />}
                        </button>
                      </div>
                    </div>
                  </div>
                  <button className="btn btn-primary w-full mt-6 justify-center" onClick={handleNext}>
                    Continue →
                  </button>
                </div>
              )}

              {step === 2 && (
                <div className="animate-page">
                  <h1 className="text-2xl font-bold mb-2" style={{ color: 'var(--navy)' }}>What can you teach? 🎓</h1>
                  <p className="text-sm mb-6" style={{ color: 'var(--muted)' }}>Add at least one skill you are confident to teach</p>
                  <div className="mb-4">
                    <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--navy)' }}>Skill I can teach</label>
                    <input className="input-field" placeholder="e.g. UI/UX Design, Python, Excel…" value={form.teaches} onChange={e => set('teaches', e.target.value)} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-3" style={{ color: 'var(--navy)' }}>Category</label>
                    <div className="flex flex-wrap gap-2">
                      {SKILL_CATEGORIES.map(c => (
                        <button key={c}
                          className="badge cursor-pointer transition-all hover:opacity-80"
                          style={{ background: 'var(--primary-pale)', color: 'var(--primary)', padding: '6px 14px', fontSize: '0.8rem' }}>
                          {c}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-3 mt-6">
                    <button className="btn btn-ghost flex-1 justify-center" onClick={() => setStep(1)}>← Back</button>
                    <button className="btn btn-primary flex-1 justify-center" onClick={handleNext}>Continue →</button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="animate-page">
                  <h1 className="text-2xl font-bold mb-2" style={{ color: 'var(--navy)' }}>What do you want to learn? 📚</h1>
                  <p className="text-sm mb-6" style={{ color: 'var(--muted)' }}>Tell us what skills you are eager to learn</p>
                  <div className="mb-6">
                    <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--navy)' }}>Skill I want to learn</label>
                    <input className="input-field" placeholder="e.g. Python, Public Speaking…" value={form.learns} onChange={e => set('learns', e.target.value)} />
                  </div>
                  {/* Journey preview */}
                  <div className="p-4 rounded-2xl mb-6" style={{ background: 'var(--primary-pale)' }}>
                    <div className="text-sm font-semibold mb-3" style={{ color: 'var(--navy)' }}>🚇 Your journey starts at</div>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full flex items-center justify-center text-2xl"
                        style={{ background: 'var(--primary)', boxShadow: '0 0 16px rgba(124,92,255,0.4)' }}>
                        👤
                      </div>
                      <div>
                        <div className="font-bold" style={{ color: 'var(--primary)' }}>Registration Station</div>
                        <div className="text-xs" style={{ color: 'var(--muted)' }}>First stop on your Metro Journey</div>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <button className="btn btn-ghost flex-1 justify-center" onClick={() => setStep(2)}>← Back</button>
                    <button className="btn btn-primary flex-1 justify-center" onClick={handleRegisterDone}>
                      Start Journey 🚇
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
