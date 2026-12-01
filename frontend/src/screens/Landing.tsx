import type { NavFn } from '../types'

const FEATURES = [
  { icon: '📚', title: 'Learn for Free', desc: 'Access verified peer teachers across design, tech, business and lifestyle skills.' },
  { icon: '🎓', title: 'Teach What You Know', desc: 'Share your expertise with others, earn Skill Cards and level up your journey.' },
  { icon: '🤝', title: 'Swap Skills Fairly', desc: 'Exchange skills one-to-one — you teach what you know, learn what you love.' },
  { icon: '🚇', title: 'Track Your Progress', desc: 'Rise from Explorer to Expert through 8 Metro Journey stations.' },
]

const STEPS = [
  { step: '01', icon: '✍️', title: 'Register & Set Up',   desc: 'Create your profile and add the skills you teach and want to learn.' },
  { step: '02', icon: '🔍', title: 'Find Your Match',     desc: 'Our smart matching connects you with the perfect skill-swap partner.' },
  { step: '03', icon: '🔄', title: 'Request a Swap',      desc: 'Send a swap request and agree on a schedule that works for both.' },
  { step: '04', icon: '🃏', title: 'Earn a Skill Card',   desc: 'Complete sessions and earn a Skill Card for every skill you master.' },
]

const STATS = [
  { value: '1,248', label: 'Active Learners' },
  { value: '342',   label: 'Skills Listed' },
  { value: '1,093', label: 'Sessions Done' },
  { value: '4.8★',  label: 'Avg. Rating' },
]

const SKILLS_MARQUEE = ['UI/UX Design','Python','Digital Marketing','Excel','Public Speaking','Figma','Data Analysis','Content Writing','Canva','React','Photoshop','SEO','JavaScript','Video Editing']

const TESTIMONIALS = [
  { name: 'Neha Verma',   station: 'Guide',      text: "I taught UI/UX and learned Python in return. The best decision I made this year!", avatar: 'NV' },
  { name: 'Aryan Mehta',  station: 'Traveller',  text: "Found a perfect match in 2 days. The Metro Journey keeps me motivated every week.", avatar: 'AM' },
  { name: 'Sneha Roy',    station: 'Guide',      text: "My Skill Cards are proof of everything I've learned. They mean more than any certificate.", avatar: 'SR' },
]

export default function Landing({ navigate }: { navigate: NavFn }) {
  return (
    <div className="min-h-screen" style={{ fontFamily: 'Poppins, sans-serif', background: '#fff' }}>

      {/* ── Navbar ── */}
      <nav
        className="sticky top-0 z-40 flex items-center justify-between px-10 py-4"
        style={{ background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(12px)', borderBottom: '1px solid var(--border)' }}
      >
        <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg"
        style={{ background: 'linear-gradient(135deg,var(--primary),#A78BFA)' }}>🚇</div>
        <span className="font-bold text-lg" style={{ color: 'var(--navy)' }}>SkillsBridge</span>
       </div>
 
        <div className="hidden md:flex items-center gap-6 text-sm font-medium" style={{ color: 'var(--muted)' }}>
          <a href="#features" className="hover:text-[var(--primary)] transition-colors cursor-pointer">Features</a>
          <a href="#how" className="hover:text-[var(--primary)] transition-colors cursor-pointer">How It Works</a>
          <a href="#journey" className="hover:text-[var(--primary)] transition-colors cursor-pointer">Metro Journey</a>
        </div>
        <div className="flex items-center gap-3">
          <button className="btn btn-ghost btn-sm" onClick={() => navigate('login')}>Login</button>
          <button className="btn btn-primary btn-sm" onClick={() => navigate('login')}>Get Started Free</button>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section
        className="relative overflow-hidden"
        style={{ background: 'linear-gradient(155deg, #F4F2FF 0%, #EDE9FE 40%, #F0F9FF 100%)', minHeight: '90vh' }}
      >
        {/* Background blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute rounded-full opacity-20 animate-float"
            style={{ width: 600, height: 600, top: -150, right: -100, background: 'radial-gradient(circle, #A78BFA, transparent 70%)' }} />
          <div className="absolute rounded-full opacity-15"
            style={{ width: 400, height: 400, bottom: -100, left: -80, background: 'radial-gradient(circle, #06B6D4, transparent 70%)' }} />
          <div className="absolute rounded-full opacity-10"
            style={{ width: 300, height: 300, top: '30%', left: '40%', background: 'radial-gradient(circle, #F472B6, transparent 70%)' }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-10 py-20 flex items-center gap-16" style={{ minHeight: '90vh' }}>
          {/* Left: copy */}
          <div className="flex-1 max-w-xl animate-page">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6"
              style={{ background: 'var(--primary-pale)', color: 'var(--primary)' }}>
              🎉 Free forever · No premium tier
            </div>
            <h1 className="font-extrabold leading-tight mb-4" style={{ fontSize: 'clamp(2.5rem,4vw,3.5rem)', color: 'var(--navy)' }}>
              Learn. Teach. Connect.
              <br />
              <span className="gradient-text">One Stop at a Time.</span>
            </h1>
            <p className="text-lg mb-8 leading-relaxed" style={{ color: 'var(--muted)' }}>
              A free peer-to-peer skill exchange platform where you teach what you know
              and learn what you love — with real people, zero cost.
            </p>
            <div className="flex items-center gap-4 flex-wrap">
              <button className="btn btn-primary btn-lg" onClick={() => navigate('login')}>
                Start Your Journey →
              </button>
              <button className="btn btn-outline btn-lg" onClick={() => navigate('login')}>
                Explore Skills
              </button>
            </div>
            {/* Mini stats */}
            <div className="flex items-center gap-6 mt-10">
              {STATS.map(s => (
                <div key={s.label}>
                  <div className="font-bold text-xl" style={{ color: 'var(--navy)' }}>{s.value}</div>
                  <div className="text-xs" style={{ color: 'var(--muted)' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Metro Journey preview card */}
          <div className="flex-1 flex justify-center items-center">
            <div className="relative w-full max-w-lg animate-card-reveal">
              {/* Floating decorative cards */}
              <div className="absolute -top-6 -left-6 card p-3 rounded-2xl shadow-lg animate-float"
                style={{ animationDelay: '0.5s', zIndex: 5 }}>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center text-base"
                    style={{ background: 'var(--primary-pale)' }}>🎓</div>
                  <div>
                    <div className="text-xs font-bold" style={{ color: 'var(--navy)' }}>New Skill Card!</div>
                    <div className="text-[11px]" style={{ color: 'var(--muted)' }}>UI/UX Design</div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 card p-3 rounded-2xl shadow-lg animate-float"
                style={{ animationDelay: '1.2s', zIndex: 5 }}>
                <div className="flex items-center gap-2">
                  <div className="text-xl">🤝</div>
                  <div>
                    <div className="text-xs font-bold" style={{ color: 'var(--navy)' }}>98% Match!</div>
                    <div className="text-[11px]" style={{ color: 'var(--muted)' }}>Aryan Mehta</div>
                  </div>
                </div>
              </div>

              {/* Main preview card */}
              <div className="card p-6 rounded-3xl" style={{ background: 'var(--navy)' }}>
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <div className="text-xs mb-1" style={{ color: 'rgba(255,255,255,0.6)' }}>Your Journey</div>
                    <div className="font-bold text-white text-lg">Metro Connector</div>
                    <div className="text-xs" style={{ color: '#A78BFA' }}>Level 2 → Level 3</div>
                  </div>
                  <div className="text-3xl animate-train-float">🚇</div>
                </div>

                {/* Mini metro line */}
                <div className="relative flex items-center justify-between my-6 px-2">
                  <div className="metro-track-line" />
                  <div className="metro-track-progress" style={{ width: '43%' }} />
                  {['R','E','C','T','G','Co','M','Ex'].map((s, i) => (
                    <div key={i}
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-bold relative z-10 ${i <= 2 ? 'animate-pulse-station' : ''}`}
                      style={{
                        background: i < 3 ? 'var(--primary)' : i === 3 ? '#A78BFA' : 'rgba(255,255,255,0.15)',
                        color: i <= 3 ? '#fff' : 'rgba(255,255,255,0.4)',
                        border: i === 3 ? '2px solid #fff' : 'none',
                      }}
                    >
                      {s}
                    </div>
                  ))}
                </div>

                <div className="text-center text-xs mt-2" style={{ color: 'rgba(255,255,255,0.5)' }}>
                  Registration → Explorer → Connector → Traveller…
                </div>

                {/* Recommended */}
                <div className="mt-5 space-y-2">
                  <div className="text-xs font-semibold mb-2" style={{ color: 'rgba(255,255,255,0.7)' }}>Recommended for you</div>
                  {[
                    { skill: 'UI/UX Design', teacher: 'Neha Verma', rating: '4.8' },
                    { skill: 'Python', teacher: 'Aryan Mehta', rating: '4.7' },
                  ].map(item => (
                    <div key={item.skill}
                      className="flex items-center justify-between p-3 rounded-xl"
                      style={{ background: 'rgba(255,255,255,0.08)' }}>
                      <div>
                        <div className="text-sm font-semibold text-white">{item.skill}</div>
                        <div className="text-[11px]" style={{ color: 'rgba(255,255,255,0.5)' }}>{item.teacher}</div>
                      </div>
                      <div className="flex items-center gap-1 text-sm" style={{ color: '#FBBF24' }}>
                        ★ <span className="text-white font-semibold">{item.rating}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Scrolling skills marquee ── */}
      <div className="py-4 overflow-hidden" style={{ background: 'var(--primary)', borderTop: '2px solid #6B4EE6' }}>
        <div className="flex gap-6 whitespace-nowrap" style={{ animation: 'marquee 20s linear infinite' }}>
          {[...SKILLS_MARQUEE, ...SKILLS_MARQUEE].map((s, i) => (
            <span key={i} className="text-sm font-medium px-4 py-1 rounded-full text-white"
              style={{ background: 'rgba(255,255,255,0.15)' }}>
              {s}
            </span>
          ))}
        </div>
        <style>{`@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
      </div>

      {/* ── Features ── */}
      <section id="features" className="py-24 px-10" style={{ background: '#fff' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-4"
              style={{ background: 'var(--primary-pale)', color: 'var(--primary)' }}>
              Why SkillsBridge?
            </div>
            <h2 className="text-4xl font-bold mb-4" style={{ color: 'var(--navy)' }}>Everything you need to grow</h2>
            <p className="text-lg max-w-xl mx-auto" style={{ color: 'var(--muted)' }}>
              No fees. No algorithms. Just real people teaching real skills.
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((f, i) => (
              <div key={f.title}
                className="card-hover card p-6 rounded-3xl text-center"
                style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="text-4xl mb-4">{f.icon}</div>
                <h3 className="font-bold text-base mb-2" style={{ color: 'var(--navy)' }}>{f.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How it works ── */}
      <section id="how" className="py-24 px-10" style={{ background: 'var(--bg)' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold mb-4" style={{ color: 'var(--navy)' }}>How it works</h2>
            <p className="text-lg" style={{ color: 'var(--muted)' }}>From sign-up to Skill Card in four simple steps</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {STEPS.map((s, i) => (
              <div key={s.step} className="relative flex flex-col items-center text-center">
                {i < STEPS.length - 1 && (
                  <div className="absolute top-8 left-1/2 w-full h-0.5 hidden lg:block"
                    style={{ background: 'linear-gradient(90deg, var(--primary), var(--primary-pale))', zIndex: 0 }} />
                )}
                <div className="relative z-10 w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-4 shadow-lg"
                  style={{ background: 'linear-gradient(135deg, var(--primary), #A78BFA)' }}>
                  {s.icon}
                </div>
                <div className="text-xs font-bold mb-1" style={{ color: 'var(--primary)' }}>Step {s.step}</div>
                <h3 className="font-bold text-base mb-2" style={{ color: 'var(--navy)' }}>{s.title}</h3>
                <p className="text-sm" style={{ color: 'var(--muted)' }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Metro Journey section ── */}
      <section id="journey" className="py-24 px-10" style={{ background: 'var(--navy)' }}>
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6"
            style={{ background: 'rgba(124,92,255,0.3)', color: '#A78BFA' }}>
            🚇 Signature Feature
          </div>
          <h2 className="text-4xl font-bold mb-4 text-white">The Metro Journey</h2>
          <p className="text-lg mb-12" style={{ color: 'rgba(255,255,255,0.6)' }}>
            Your learning progress visualised as a metro line. Every skill you complete moves your train forward.
          </p>
          {/* Station row */}
          <div className="relative flex items-start justify-between px-4">
            <div className="absolute top-6 left-4 right-4 h-1 rounded"
              style={{ background: 'rgba(255,255,255,0.1)', zIndex: 0 }} />
            <div className="absolute top-6 left-4 h-1 rounded"
              style={{ width: '43%', background: 'linear-gradient(90deg, var(--primary), #A78BFA)', zIndex: 1 }} />
            {[
              { n:'Registration',icon:'👤',done:true},
              { n:'Explorer',icon:'🔍',done:true},
              { n:'Connector',icon:'🤝',done:true},
              { n:'Traveller',icon:'🚇',done:true,current:true},
              { n:'Guide',icon:'📖',done:false},
              { n:'Collaborator',icon:'⭐',done:false},
              { n:'Mentor',icon:'🎓',done:false},
              { n:'Expert',icon:'👑',done:false},
            ].map(st => (
              <div key={st.n} className="flex flex-col items-center gap-2 relative z-10">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center text-xl ${st.current ? 'animate-pulse-station' : ''}`}
                  style={{
                    background: st.done ? 'var(--primary)' : 'rgba(255,255,255,0.1)',
                    border: st.current ? '3px solid #fff' : st.done ? 'none' : '2px solid rgba(255,255,255,0.2)',
                    boxShadow: st.done ? '0 0 16px rgba(124,92,255,0.5)' : 'none',
                  }}
                >
                  {st.icon}
                </div>
                <span className="text-[11px] font-medium" style={{ color: st.done ? '#fff' : 'rgba(255,255,255,0.4)' }}>
                  {st.n}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm" style={{ color: 'rgba(255,255,255,0.5)' }}>
            Every skill you learn and teach advances your train to the next station.
          </p>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="py-24 px-10" style={{ background: '#fff' }}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4" style={{ color: 'var(--navy)' }}>Loved by learners</h2>
          </div>
          <div className="grid grid-cols-3 gap-6">
            {TESTIMONIALS.map(t => (
              <div key={t.name} className="card card-hover p-6 rounded-3xl">
                <p className="text-sm leading-relaxed mb-5" style={{ color: 'var(--muted)' }}>"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white"
                    style={{ background: 'linear-gradient(135deg,var(--primary),#A78BFA)' }}>
                    {t.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-sm" style={{ color: 'var(--navy)' }}>{t.name}</div>
                    <div className="text-xs" style={{ color: 'var(--primary)' }}>🚇 {t.station}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="py-20 px-10" style={{ background: 'linear-gradient(135deg,var(--primary),#A78BFA)' }}>
        <div className="max-w-3xl mx-auto text-center">
          <div className="text-5xl mb-4">🚇</div>
          <h2 className="text-4xl font-bold text-white mb-4">Ready to board?</h2>
          <p className="text-lg mb-8" style={{ color: 'rgba(255,255,255,0.8)' }}>
            Join 1,248 learners already on their journey. It is completely free.
          </p>
          <button className="btn btn-lg text-[var(--primary)] font-bold"
            style={{ background: '#fff', borderRadius: '14px' }}
            onClick={() => navigate('login')}>
            Start Your Journey Now →
          </button>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="py-10 px-10 text-center border-t" style={{ borderColor: 'var(--border)', background: '#fff' }}>
        <div className="flex items-center justify-center gap-3 mb-3">
          <div className="w-8 h-8 rounded-xl flex items-center justify-center text-base"
            style={{ background: 'var(--primary)' }}>🚇</div>
          <span className="font-bold text-base" style={{ color: 'var(--navy)' }}>SkillsBridge</span>
        </div>
        <p className="text-sm mb-1" style={{ color: 'var(--muted)' }}>Learn. Teach. Connect. One Stop at a Time.</p>
        <p className="text-xs" style={{ color: 'var(--muted-light)' }}>© 2025 SkillsBridge · Free for everyone, always.</p>
      </footer>
    </div>
  )
}
