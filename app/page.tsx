'use client'

import { useState, useEffect } from 'react'
import {
  Upload, Link2, Sparkles, Eye, Type, Music, TrendingUp, Lightbulb,
  BarChart3, Zap, CheckCircle2, ArrowRight, Menu, X, Play, Star,
  ChevronRight, BarChart2, Target, Layers
} from 'lucide-react'
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts'

// ─── NAVBAR ──────────────────────────────────────────────────────────────────
function NavBar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#0f172a]/95 backdrop-blur-sm shadow-lg shadow-black/20' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#8b5cf6] to-[#06b6d4] flex items-center justify-center">
              <BarChart2 className="w-4 h-4 text-white" />
            </div>
            <span className="text-lg font-bold text-[#f8fafc]">ReelScore</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-[#94a3b8] hover:text-[#f8fafc] transition-colors">Features</a>
            <a href="#how-it-works" className="text-sm text-[#94a3b8] hover:text-[#f8fafc] transition-colors">How It Works</a>
            <a href="#pricing" className="text-sm text-[#94a3b8] hover:text-[#f8fafc] transition-colors">Pricing</a>
            <a href="#testimonials" className="text-sm text-[#94a3b8] hover:text-[#f8fafc] transition-colors">For Creators</a>
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <button className="text-sm text-[#94a3b8] hover:text-[#f8fafc] transition-colors">Login</button>
            <button className="text-sm font-semibold px-4 py-2 rounded-lg bg-[#8b5cf6] hover:bg-[#7c3aed] text-white transition-colors">
              Try Free
            </button>
          </div>

          {/* Mobile toggle */}
          <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden text-[#f8fafc]">
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[#1e293b] border-t border-[#334155] px-4 py-4 space-y-3">
          <a href="#features" className="block text-sm text-[#94a3b8] hover:text-[#f8fafc]" onClick={() => setMobileOpen(false)}>Features</a>
          <a href="#how-it-works" className="block text-sm text-[#94a3b8] hover:text-[#f8fafc]" onClick={() => setMobileOpen(false)}>How It Works</a>
          <a href="#pricing" className="block text-sm text-[#94a3b8] hover:text-[#f8fafc]" onClick={() => setMobileOpen(false)}>Pricing</a>
          <a href="#testimonials" className="block text-sm text-[#94a3b8] hover:text-[#f8fafc]" onClick={() => setMobileOpen(false)}>For Creators</a>
          <div className="pt-3 border-t border-[#334155] flex flex-col gap-2">
            <button className="text-sm text-[#94a3b8] text-left">Login</button>
            <button className="text-sm font-semibold px-4 py-2 rounded-lg bg-[#8b5cf6] text-white text-center">Try Free</button>
          </div>
        </div>
      )}
    </nav>
  )
}

// ─── HERO ────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center px-4 pt-16 pb-12">
      <div className="max-w-4xl mx-auto space-y-6 animate-fade-in-up">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#8b5cf6]/10 border border-[#8b5cf6]/20 text-xs font-medium text-[#8b5cf6]">
          <Sparkles className="w-3 h-3" />
          AI-Powered Video Analytics
        </div>
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-[#f8fafc] leading-tight">
          Know your score<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8b5cf6] to-[#06b6d4]">before you post.</span>
        </h1>
        <p className="text-lg sm:text-xl text-[#94a3b8] max-w-2xl mx-auto">
          ReelScore analyzes your TikToks and Shorts across 5 critical dimensions — giving you the edge to go viral, not flatline.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <button className="group flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#8b5cf6] to-[#7c3aed] text-white font-semibold text-sm hover:scale-105 transition-transform">
            <Upload className="w-4 h-4" />
            Analyze Your First Video
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="flex items-center gap-2 px-6 py-3 rounded-xl border border-[#334155] text-[#94a3b8] font-semibold text-sm hover:border-[#06b6d4] hover:text-[#06b6d4] transition-colors">
            <Link2 className="w-4 h-4" />
            Paste a Video Link
          </button>
        </div>
      </div>
    </section>
  )
}

// ─── SCORE PREVIEW ───────────────────────────────────────────────────────────
const mockScores = [
  { subject: 'Hook Strength', value: 87, fullMark: 100 },
  { subject: 'Watch-Through', value: 72, fullMark: 100 },
  { subject: 'Caption Quality', value: 91, fullMark: 100 },
  { subject: 'Sound Pairing', value: 68, fullMark: 100 },
  { subject: 'Trending Factor', value: 79, fullMark: 100 },
]

function ScorePreview() {
  const [phase, setPhase] = useState<'idle' | 'scoring' | 'done'>('idle')

  const handleAnalyze = () => {
    setPhase('scoring')
    setTimeout(() => setPhase('done'), 2500)
  }

  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#f8fafc] mb-3">See It In Action</h2>
          <p className="text-[#94a3b8]">Drop a video URL or upload a file and watch the analysis unfold.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Upload Zone */}
          <div className="bg-[#1e293b] rounded-2xl border border-[#334155] p-8 space-y-6">
            {phase === 'idle' && (
              <div className="space-y-4">
                <div
                  className="border-2 border-dashed border-[#334155] rounded-xl p-12 text-center hover:border-[#8b5cf6] transition-colors cursor-pointer group"
                  onClick={handleAnalyze}
                >
                  <Upload className="w-10 h-10 text-[#94a3b8] mx-auto mb-3 group-hover:text-[#8b5cf6] transition-colors" />
                  <p className="text-sm text-[#f8fafc] font-medium mb-1">Drag & drop your video here</p>
                  <p className="text-xs text-[#94a3b8]">MP4, MOV, WebM up to 500MB</p>
                </div>
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-[#334155]" />
                  </div>
                  <div className="relative flex justify-center text-xs">
                    <span className="px-3 bg-[#1e293b] text-[#94a3b8]">or paste a link</span>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-1 flex items-center gap-2 bg-[#0f172a] border border-[#334155] rounded-lg px-4 py-3">
                    <Link2 className="w-4 h-4 text-[#94a3b8]" />
                    <input
                      type="text"
                      placeholder="https://tiktok.com/..."
                      className="flex-1 bg-transparent text-sm text-[#f8fafc] placeholder-[#94a3b8] outline-none"
                    />
                  </div>
                  <button
                    onClick={handleAnalyze}
                    className="px-5 py-3 rounded-lg bg-[#8b5cf6] hover:bg-[#7c3aed] text-white text-sm font-semibold transition-colors"
                  >
                    Analyze
                  </button>
                </div>
              </div>
            )}

            {phase === 'scoring' && (
              <div className="py-16 text-center space-y-4">
                <div className="relative w-24 h-24 mx-auto">
                  <div className="absolute inset-0 rounded-full border-4 border-[#334155]" />
                  <div className="absolute inset-0 rounded-full border-4 border-[#8b5cf6] border-t-transparent animate-spin" style={{ animationDuration: '1s' }} />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Sparkles className="w-8 h-8 text-[#8b5cf6]" />
                  </div>
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#f8fafc]">Analyzing your video...</p>
                  <p className="text-xs text-[#94a3b8] mt-1">Hook · Watch-through · Caption · Sound · Trend</p>
                </div>
                <div className="space-y-2 max-w-xs mx-auto">
                  {['Detecting hook patterns', 'Predicting retention', 'Scoring caption quality', 'Evaluating sound sync', 'Measuring trend alignment'].map((step, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-[#94a3b8]">
                      <div className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold ${i < 3 ? 'bg-[#8b5cf6] text-white' : 'bg-[#334155] text-[#94a3b8]'}`}>{i + 1}</div>
                      <span className={i < 3 ? 'text-[#f8fafc]' : ''}>{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {phase === 'done' && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-[#10b981] text-sm font-medium">
                  <CheckCircle2 className="w-4 h-4" />
                  Analysis complete
                </div>
                <div className="flex items-center gap-3 bg-[#0f172a] rounded-xl p-4">
                  <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-[#8b5cf6] to-[#06b6d4] flex items-center justify-center shrink-0">
                    <Play className="w-6 h-6 text-white ml-1" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#f8fafc]">my_reel_v2.mp4</p>
                    <p className="text-xs text-[#94a3b8]">TikTok · 28s · 1.2M views</p>
                  </div>
                </div>
                <button onClick={() => setPhase('idle')} className="w-full text-xs text-[#94a3b8] hover:text-[#f8fafc] transition-colors py-2">
                  Analyze another video
                </button>
              </div>
            )}
          </div>

          {/* Radar Chart + Score */}
          <div className="space-y-6">
            {phase === 'done' ? (
              <div className="animate-fade-in-up">
                {/* Overall Score */}
                <div className="flex items-center gap-6 mb-6">
                  <div className="relative w-28 h-28 shrink-0">
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                      <circle cx="60" cy="60" r="50" fill="none" stroke="#334155" strokeWidth="8" />
                      <circle cx="60" cy="60" r="50" fill="none" stroke="#8b5cf6" strokeWidth="8"
                        strokeDasharray="314" strokeDashoffset="94" strokeLinecap="round" />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-3xl font-extrabold text-[#f8fafc]">78</span>
                      <span className="text-xs text-[#94a3b8]">/100</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-[#f8fafc]">Solid Score!</p>
                    <p className="text-sm text-[#94a3b8]">Your video has strong caption quality and hook strength. Work on sound pairing to boost overall performance.</p>
                  </div>
                </div>

                {/* Radar Chart */}
                <div className="bg-[#1e293b] rounded-2xl border border-[#334155] p-6">
                  <ResponsiveContainer width="100%" height={280}>
                    <RadarChart data={mockScores} cx="50%" cy="50%" outerRadius="75%">
                      <PolarGrid stroke="#334155" />
                      <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 11 }} />
                      <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: '#94a3b8', fontSize: 10 }} />
                      <Radar name="Score" dataKey="value" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.25} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>

                {/* Dimension breakdown */}
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mt-4">
                  {mockScores.map((s) => (
                    <div key={s.subject} className="bg-[#1e293b] rounded-lg p-3 border border-[#334155] text-center">
                      <div className="text-lg font-bold text-[#f8fafc]">{s.value}</div>
                      <div className="text-[10px] text-[#94a3b8] mt-0.5 leading-tight">{s.subject}</div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="bg-[#1e293b] rounded-2xl border border-[#334155] p-8 flex flex-col items-center justify-center min-h-[400px] text-center space-y-4">
                <div className="w-20 h-20 rounded-2xl bg-[#334155] flex items-center justify-center">
                  <BarChart3 className="w-10 h-10 text-[#94a3b8]" />
                </div>
                <p className="text-sm text-[#94a3b8]">Your scores will appear here</p>
                <p className="text-xs text-[#94a3b8]/60">Upload or link a video to see the 5-dimension breakdown</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── FEATURES GRID ───────────────────────────────────────────────────────────
const features = [
  {
    icon: Target,
    title: 'Hook Strength Analysis',
    desc: 'Measures the power of your first 3 seconds. Does your opening frame grab attention or get skipped?',
    color: '#8b5cf6',
  },
  {
    icon: Eye,
    title: 'Watch-Through Prediction',
    desc: 'AI predicts your retention curve based on pacing, cuts, and visual engagement signals.',
    color: '#06b6d4',
  },
  {
    icon: Type,
    title: 'Caption Quality Score',
    desc: 'Evaluates text placement, readability, keyword optimization, and emoji effectiveness.',
    color: '#10b981',
  },
  {
    icon: Music,
    title: 'Sound Pairing Analysis',
    desc: 'Checks audio-to-visual sync, trending sound usage, and audio quality markers.',
    color: '#f59e0b',
  },
  {
    icon: TrendingUp,
    title: 'Trending Factor Score',
    desc: 'Compares your content against current trending formats, topics, and creative patterns.',
    color: '#ec4899',
  },
  {
    icon: Lightbulb,
    title: 'Improvement Tips',
    desc: 'Actionable, specific suggestions ranked by impact — what to change first to boost your score.',
    color: '#06b6d4',
  },
]

function FeaturesSection() {
  return (
    <section id="features" className="py-20 px-4 bg-[#0f172a]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#f8fafc] mb-3">
            Five Dimensions. One Score.
          </h2>
          <p className="text-[#94a3b8] max-w-xl mx-auto">
            ReelScore breaks your video down into the exact signals the algorithm cares about.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="group bg-[#1e293b] rounded-2xl border border-[#334155] p-6 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/30 transition-all duration-300"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                style={{ backgroundColor: `${f.color}20` }}
              >
                <f.icon className="w-6 h-6" style={{ color: f.color }} />
              </div>
              <h3 className="text-base font-semibold text-[#f8fafc] mb-2">{f.title}</h3>
              <p className="text-sm text-[#94a3b8] leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── HOW IT WORKS ────────────────────────────────────────────────────────────
const steps = [
  {
    n: '01',
    title: 'Upload or Paste a Link',
    desc: 'Drop your video file or paste a TikTok/YouTube Shorts URL. We support all major formats.',
    icon: Upload,
  },
  {
    n: '02',
    title: 'AI Runs the Analysis',
    desc: 'Our models evaluate all 5 dimensions simultaneously — hook, retention, caption, sound, and trend.',
    icon: Sparkles,
  },
  {
    n: '03',
    title: 'Get Your Score & Tips',
    desc: 'Receive your overall score, radar chart, dimension breakdown, and specific tips to improve.',
    icon: Lightbulb,
  },
]

function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 px-4 bg-[#1e293b]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#f8fafc] mb-3">How It Works</h2>
          <p className="text-[#94a3b8]">Three steps from upload to insight.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((s, i) => (
            <div key={s.title} className="relative text-center">
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-10 left-[60%] w-[80%] h-px bg-gradient-to-r from-[#334155] to-transparent" />
              )}
              <div className="relative inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-[#0f172a] border border-[#334155] mb-5">
                <span className="absolute -top-3 -left-2 text-5xl font-extrabold text-[#8b5cf6]/10">{s.n}</span>
                <s.icon className="w-8 h-8 text-[#8b5cf6]" />
              </div>
              <h3 className="text-lg font-semibold text-[#f8fafc] mb-2">{s.title}</h3>
              <p className="text-sm text-[#94a3b8]">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── STATS BAR ──────────────────────────────────────────────────────────────
const stats = [
  { value: '2.4M+', label: 'Videos Analyzed' },
  { value: '4.8/5', label: 'Creator Rating' },
  { value: '89%', label: 'Score Accuracy' },
  { value: '< 30s', label: 'Avg Analysis Time' },
]

function StatsBar() {
  return (
    <section className="py-12 px-4 bg-[#0f172a] border-y border-[#334155]">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {stats.map((s) => (
          <div key={s.label}>
            <div className="text-3xl sm:text-4xl font-extrabold text-[#f8fafc] mb-1">{s.value}</div>
            <div className="text-sm text-[#94a3b8]">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

// ─── TESTIMONIALS ───────────────────────────────────────────────────────────
const testimonials = [
  {
    name: 'Maya Chen',
    handle: '@mayacreates',
    avatar: 'MC',
    avatarBg: 'from-violet-500 to-cyan-500',
    score: '94',
    scoreDiff: '+31',
    text: 'I went from guessing to knowing. ReelScore showed me my hook was weak — fixed it and hit 500K views that same week.',
    platform: 'TikTok',
  },
  {
    name: 'Jordan Pierce',
    handle: '@jordanpierce',
    avatar: 'JP',
    avatarBg: 'from-cyan-500 to-teal-500',
    score: '88',
    scoreDiff: '+24',
    text: 'The caption quality score alone saved me. My CTR went up 40% after following the keyword suggestions.',
    platform: 'YouTube Shorts',
  },
  {
    name: 'Aaliya Ross',
    handle: '@aaliyaross',
    avatar: 'AR',
    avatarBg: 'from-pink-500 to-rose-500',
    score: '96',
    scoreDiff: '+19',
    text: 'Growth plan is worth every cent. Comparison mode showed me exactly why my competitor\'s video outperformed mine.',
    platform: 'TikTok',
  },
]

function Testimonials() {
  return (
    <section id="testimonials" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#f8fafc] mb-3">Creators Who Scored Higher</h2>
          <p className="text-[#94a3b8]">Real results from creators who trusted the data.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-[#1e293b] rounded-2xl border border-[#334155] p-6 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.avatarBg} flex items-center justify-center text-sm font-bold text-white`}>
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#f8fafc]">{t.name}</p>
                  <p className="text-xs text-[#94a3b8]">{t.handle}</p>
                </div>
                <div className="ml-auto text-right">
                  <div className="text-xs text-[#94a3b8]">Score</div>
                  <div className="text-lg font-bold text-[#8b5cf6]">{t.score}</div>
                </div>
              </div>
              <div className="inline-flex items-center gap-1 text-xs font-semibold text-[#10b981] bg-[#10b981]/10 px-2 py-1 rounded-full mb-3">
                <TrendingUp className="w-3 h-3" />
                {t.scoreDiff} from baseline
              </div>
              <p className="text-sm text-[#94a3b8] leading-relaxed mb-3">&ldquo;{t.text}&rdquo;</p>
              <div className="flex items-center gap-1 text-xs text-[#94a3b8]">
                <Star className="w-3 h-3 fill-[#f59e0b] text-[#f59e0b]" />
                {t.platform}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── PRICING ─────────────────────────────────────────────────────────────────
const plans = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    desc: 'Dip your toes in. One video a month is enough to learn the ropes.',
    features: ['1 video analysis/mo', 'Overall score only', 'Basic tips'],
    cta: 'Start Free',
    highlight: false,
  },
  {
    name: 'Starter',
    price: '$12',
    period: 'per month',
    desc: 'For creators who are serious about improving their content.',
    features: ['5 video analyses/mo', 'All 5 dimension scores', 'Improvement tips', 'Radar chart view', 'Email support'],
    cta: 'Get Starter',
    highlight: true,
  },
  {
    name: 'Growth',
    price: '$29',
    period: 'per month',
    desc: 'Full intelligence for creators competing at scale.',
    features: ['Unlimited analyses', 'Trend tracking dashboard', 'Comparison mode', 'Priority support', 'Export reports', 'Early features'],
    cta: 'Get Growth',
    highlight: false,
  },
]

function Pricing() {
  return (
    <section id="pricing" className="py-20 px-4 bg-[#1e293b]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#f8fafc] mb-3">Start Scoring Today</h2>
          <p className="text-[#94a3b8]">No hidden fees. Cancel anytime.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6 items-start">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`rounded-2xl border p-6 space-y-4 ${p.highlight
                  ? 'bg-[#0f172a] border-[#8b5cf6] ring-1 ring-[#8b5cf6]/50 shadow-lg shadow-[#8b5cf6]/10'
                  : 'bg-[#0f172a] border-[#334155]'
                }`}
            >
              {p.highlight && (
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8b5cf6] bg-[#8b5cf6]/10 px-2.5 py-1 rounded-full">
                  <Zap className="w-3 h-3" />
                  Most Popular
                </div>
              )}
              <div>
                <h3 className="text-lg font-semibold text-[#f8fafc]">{p.name}</h3>
                <div className="flex items-end gap-1 mt-1">
                  <span className="text-4xl font-extrabold text-[#f8fafc]">{p.price}</span>
                  <span className="text-sm text-[#94a3b8] mb-1">/{p.period}</span>
                </div>
                <p className="text-xs text-[#94a3b8] mt-2">{p.desc}</p>
              </div>
              <ul className="space-y-2">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-[#f8fafc]">
                    <CheckCircle2 className="w-4 h-4 text-[#10b981] shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <button
                className={`w-full py-3 rounded-xl text-sm font-semibold transition-colors ${p.highlight
                    ? 'bg-[#8b5cf6] hover:bg-[#7c3aed] text-white'
                    : 'bg-[#334155] hover:bg-[#475569] text-[#f8fafc]'
                  }`}
              >
                {p.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── CTA ─────────────────────────────────────────────────────────────────────
function CTASection() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <div className="rounded-3xl bg-gradient-to-r from-[#8b5cf6] to-[#7c3aed] p-12 space-y-6">
          <Layers className="w-12 h-12 text-white/80 mx-auto" />
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Your next video could be viral.<br />Let&apos;s find out.
          </h2>
          <p className="text-white/70 text-lg max-w-xl mx-auto">
            Join 50,000+ creators who stopped guessing and started scoring.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-[#8b5cf6] font-bold text-sm hover:scale-105 transition-transform">
              Analyze for Free
              <ArrowRight className="w-4 h-4" />
            </button>
            <button className="flex items-center gap-2 px-6 py-3 rounded-xl border border-white/30 text-white text-sm font-semibold hover:bg-white/10 transition-colors">
              View Example Report
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── FOOTER ──────────────────────────────────────────────────────────────────
function Footer() {
  const links = {
    Product: ['Features', 'How It Works', 'Pricing', 'Changelog'],
    Company: ['About', 'Blog', 'Careers', 'Press'],
    Legal: ['Privacy', 'Terms', 'Cookies'],
    Support: ['Help Center', 'Contact', 'Community'],
  }

  return (
    <footer className="border-t border-[#334155] py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h4 className="text-xs font-semibold text-[#f8fafc] uppercase tracking-wider mb-3">{category}</h4>
              <ul className="space-y-2">
                {items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-xs text-[#94a3b8] hover:text-[#f8fafc] transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-[#334155]">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-[#8b5cf6] to-[#06b6d4] flex items-center justify-center">
              <BarChart2 className="w-3 h-3 text-white" />
            </div>
            <span className="text-sm font-semibold text-[#f8fafc]">ReelScore</span>
          </div>
          <p className="text-xs text-[#94a3b8]">&copy; 2025 ReelScore. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

// ─── PAGE ────────────────────────────────────────────────────────────────────
export default function Home() {
  return (
    <main className="bg-[#0f172a] min-h-screen">
      <NavBar />
      <Hero />
      <ScorePreview />
      <FeaturesSection />
      <HowItWorks />
      <StatsBar />
      <Testimonials />
      <Pricing />
      <CTASection />
      <Footer />
    </main>
  )
}