import Image from 'next/image'

// ── SVG Icons (heroicons-style) ───────────────────────────────
function IconFire({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.62a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 18a3.75 3.75 0 00.495-7.467 5.99 5.99 0 00-1.925 3.546 5.974 5.974 0 01-2.133-1A3.75 3.75 0 0012 18z" />
    </svg>
  )
}
function IconChartBar({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
    </svg>
  )
}
function IconCamera({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z" />
    </svg>
  )
}
function IconClock({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  )
}
function IconList({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zM3.75 12h.007v.008H3.75V12zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm-.375 5.25h.007v.008H3.75v-.008zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
    </svg>
  )
}
function IconTrending({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
    </svg>
  )
}
function IconSparkles({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
    </svg>
  )
}
function IconTrophy({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 002.748 1.35m8.272-6.842V4.5c0 2.108-.966 3.99-2.48 5.228m2.48-5.492a46.32 46.32 0 012.916.52 6.003 6.003 0 01-5.395 4.972m0 0a6.726 6.726 0 01-2.749 1.35m0 0a6.772 6.772 0 01-3.044 0" />
    </svg>
  )
}
function IconBell({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
    </svg>
  )
}
function IconPlay({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M8 5v14l11-7z" />
    </svg>
  )
}

// ── Data ──────────────────────────────────────────────────────
const features = [
  {
    Icon: IconFire,
    title: 'AI Roasts',
    description: 'Skipped a workout? Your AI coach has something to say. Personalized roasts that learn your excuses and hit you right where it motivates.',
    gradient: 'from-orange-500/10 to-red-500/10',
    border: 'border-orange-500/20',
    accent: 'text-orange-400',
    iconBg: 'bg-orange-500/10',
  },
  {
    Icon: IconChartBar,
    title: 'Track Everything',
    description: 'Every rep, every set, every PR. Detailed logging keeps you honest and shows exactly how far you\'ve come — the numbers never lie.',
    gradient: 'from-blue-500/10 to-cyan-500/10',
    border: 'border-blue-500/20',
    accent: 'text-blue-400',
    iconBg: 'bg-blue-500/10',
  },
  {
    Icon: IconCamera,
    title: 'Progress Photos',
    description: 'Document your transformation week by week. Side-by-side comparisons that prove the work is paying off — or that you need more of it.',
    gradient: 'from-purple-500/10 to-pink-500/10',
    border: 'border-purple-500/20',
    accent: 'text-purple-400',
    iconBg: 'bg-purple-500/10',
  },
]

const extras = [
  { Icon: IconClock,    label: 'Rest & Workout Timer' },
  { Icon: IconList,     label: 'Exercise Library — 1,000+ Movements' },
  { Icon: IconTrending, label: 'Advanced Analytics & Insights' },
  { Icon: IconSparkles, label: 'Personalized AI Workout Plans' },
  { Icon: IconTrophy,   label: 'Challenges & Achievements' },
  { Icon: IconBell,     label: 'Smart Workout Reminders' },
]

const steps = [
  {
    number: '01',
    title: 'Download & Set Up',
    description: 'Get the app, set your goals, and tell the AI what you\'re training for. Takes 2 minutes.',
  },
  {
    number: '02',
    title: 'Log Your Workouts',
    description: 'Track every session. The AI watches your consistency and learns your patterns — the good and the bad.',
  },
  {
    number: '03',
    title: 'Get Pushed Hard',
    description: 'Miss a session? Expect a roast. Nail your PR? You\'ll still be pushed for more. That\'s how progress is built.',
  },
]

// ── Phone Mockup Widget ───────────────────────────────────────
function PhoneWidget() {
  return (
    <div className="relative mx-auto w-[256px]">
      <div className="absolute inset-0 bg-primary/20 rounded-[3.5rem] blur-3xl scale-75 -z-10" />
      {/* Phone frame */}
      <div className="relative bg-[#111318] border border-white/10 rounded-[3rem] p-3 shadow-[0_30px_80px_rgba(0,0,0,0.9)]">
        {/* Notch */}
        <div className="absolute top-3.5 left-1/2 -translate-x-1/2 w-16 h-5 bg-[#0D0D0D] rounded-full z-10" />
        {/* Screen */}
        <div className="bg-[#0E0F11] rounded-[2.4rem] overflow-hidden flex flex-col gap-2.5 pt-9 pb-5 px-3.5">
          {/* App header */}
          <div className="flex items-center gap-2 pt-1 pb-0.5">
            <Image src="/app_icon.png" alt="Iron Oracle" width={24} height={24} className="rounded-lg" />
            <span className="text-white text-[11px] font-bold">Iron Oracle</span>
            <span className="ml-auto w-2 h-2 bg-green-500 rounded-full" />
          </div>
          {/* AI coach message */}
          <div className="bg-primary/10 border border-primary/20 rounded-2xl p-3">
            <p className="text-primary text-[9px] font-bold uppercase tracking-wider mb-1">AI Coach</p>
            <p className="text-white text-[11px] leading-snug">&ldquo;Chest day. No negotiating. Let&apos;s go.&rdquo;</p>
          </div>
          {/* Today's workout */}
          <div className="bg-white/[0.04] border border-white/5 rounded-2xl p-3">
            <p className="text-gray-500 text-[9px] uppercase tracking-wider mb-1.5">Today&apos;s Workout</p>
            <p className="text-white text-[13px] font-bold mb-2.5">Chest &amp; Triceps</p>
            <div className="w-full bg-white/5 rounded-full h-1.5 mb-1">
              <div className="bg-primary h-1.5 rounded-full w-[68%]" />
            </div>
            <div className="flex justify-between">
              <p className="text-gray-500 text-[9px]">Progress</p>
              <p className="text-primary text-[9px] font-bold">68%</p>
            </div>
          </div>
          {/* Stats row */}
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-white/[0.04] border border-white/5 rounded-2xl p-3 text-center">
              <p className="text-white text-[22px] font-black leading-none">7</p>
              <p className="text-gray-500 text-[9px] mt-0.5">Day Streak</p>
            </div>
            <div className="bg-white/[0.04] border border-white/5 rounded-2xl p-3 text-center">
              <p className="text-white text-[22px] font-black leading-none">12</p>
              <p className="text-gray-500 text-[9px] mt-0.5">PRs Broken</p>
            </div>
          </div>
          {/* Next exercise */}
          <div className="bg-white/[0.04] border border-white/5 rounded-2xl p-3">
            <p className="text-gray-500 text-[9px] uppercase tracking-wider mb-1.5">Next Up</p>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white text-[11px] font-bold">Bench Press</p>
                <p className="text-gray-500 text-[9px]">4 sets &times; 8 reps</p>
              </div>
              <div className="w-7 h-7 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
                <IconPlay className="w-3.5 h-3.5 text-primary" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Page ──────────────────────────────────────────────────────
export default function Home() {
  return (
    <div className="bg-[#0A0A0A] overflow-x-hidden">

      {/* ── Hero ── */}
      <section className="relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[480px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20 lg:pt-28 pb-20 sm:pb-28">
          <div className="lg:grid lg:grid-cols-2 lg:gap-14 items-center">

            {/* Left: Text */}
            <div className="text-center lg:text-left">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 mb-6 sm:mb-8">
                <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
                <span className="text-primary text-[11px] font-semibold uppercase tracking-widest">AI-Powered Fitness Coach</span>
              </div>

              {/* Headline */}
              <h1 className="text-[2.6rem] sm:text-5xl md:text-6xl lg:text-[4.5rem] font-black text-white leading-[0.92] tracking-tight mb-5 sm:mb-6">
                TRAIN HARD.<br />
                <span className="bg-gradient-to-r from-primary via-orange-400 to-secondary bg-clip-text text-transparent">
                  GET PUSHED.
                </span><br />
                SEE RESULTS.
              </h1>

              <p className="text-base sm:text-lg text-gray-400 max-w-lg mx-auto lg:mx-0 mb-8 leading-relaxed">
                Iron Oracle is the AI fitness coach that calls you out when you slack and pushes
                you harder when you want to quit. No sugar-coating. Just relentless gains.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col xs:flex-row gap-3 justify-center lg:justify-start">
                <a
                  href="https://play.google.com/store"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 bg-primary hover:bg-orange-500 text-white font-bold text-sm sm:text-base px-6 sm:px-7 py-3.5 sm:py-4 rounded-xl transition-all hover:scale-105 hover:shadow-glow-lg"
                >
                  <IconPlay className="w-4 h-4 shrink-0" />
                  Download on Google Play
                </a>
                <a
                  href="#features"
                  className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold text-sm sm:text-base px-6 sm:px-7 py-3.5 sm:py-4 rounded-xl transition-all"
                >
                  See Features
                </a>
              </div>

              {/* Star rating */}
              <div className="mt-6 sm:mt-8 flex items-center gap-3 justify-center lg:justify-start">
                <div className="flex gap-0.5">
                  {[0,1,2,3,4].map((i) => (
                    <svg key={i} className="w-4 h-4 text-secondary" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-gray-400 text-sm">4.8 — 2,000+ reviews</span>
              </div>
            </div>

            {/* Right: Phone mockup (desktop only) */}
            <div className="hidden lg:flex justify-center items-center">
              <PhoneWidget />
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats Strip ── */}
      <div className="border-y border-white/5 bg-white/[0.015]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-10">
          <div className="grid grid-cols-3 divide-x divide-white/5">
            <div className="text-center px-4">
              <p className="text-2xl sm:text-4xl font-black text-white">10K+</p>
              <p className="text-gray-500 text-xs sm:text-sm mt-1">Downloads</p>
            </div>
            <div className="text-center px-4">
              <p className="text-2xl sm:text-4xl font-black text-white">4.8</p>
              <p className="text-gray-500 text-xs sm:text-sm mt-1">App Rating</p>
            </div>
            <div className="text-center px-4">
              <p className="text-2xl sm:text-4xl font-black text-white">500K+</p>
              <p className="text-gray-500 text-xs sm:text-sm mt-1">Workouts Logged</p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Features ── */}
      <section id="features" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <div className="text-center mb-12 sm:mb-16">
          <p className="text-primary text-[11px] font-semibold uppercase tracking-widest mb-3">Features</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight">
            Everything you need to{' '}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              stop making excuses
            </span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className={`p-6 sm:p-8 rounded-2xl bg-gradient-to-br ${f.gradient} border ${f.border} hover:scale-[1.02] transition-transform`}
            >
              <div className={`w-11 h-11 ${f.iconBg} border ${f.border} rounded-xl flex items-center justify-center mb-5`}>
                <f.Icon className={`w-6 h-6 ${f.accent}`} />
              </div>
              <h3 className={`text-lg sm:text-xl font-black mb-3 ${f.accent}`}>{f.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-5 sm:mt-6 grid sm:grid-cols-2 gap-3">
          {extras.map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-3 bg-white/[0.03] border border-white/5 rounded-xl px-4 sm:px-5 py-3.5 hover:bg-white/[0.06] transition-colors"
            >
              <div className="w-8 h-8 bg-primary/10 border border-primary/10 rounded-lg flex items-center justify-center shrink-0">
                <item.Icon className="w-4 h-4 text-primary" />
              </div>
              <span className="text-gray-300 text-sm font-medium">{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── App Widgets Preview ── */}
      <section className="border-y border-white/5 bg-white/[0.015] py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">

            {/* Widget grid */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-12 lg:mb-0">

              {/* Streak Widget */}
              <div className="bg-[#111318] border border-white/5 rounded-2xl p-4 sm:p-5">
                <p className="text-gray-500 text-[10px] sm:text-xs uppercase tracking-wider mb-2">Current Streak</p>
                <p className="text-3xl sm:text-4xl font-black text-white leading-none">14</p>
                <p className="text-primary text-xs font-semibold mt-1">days</p>
                <div className="mt-3 flex gap-1">
                  {[0,1,2,3,4,5,6].map((i) => (
                    <div key={i} className={`h-1.5 flex-1 rounded-full ${i < 6 ? 'bg-primary' : 'bg-white/10'}`} />
                  ))}
                </div>
              </div>

              {/* Volume Widget */}
              <div className="bg-[#111318] border border-white/5 rounded-2xl p-4 sm:p-5">
                <p className="text-gray-500 text-[10px] sm:text-xs uppercase tracking-wider mb-2">Weekly Volume</p>
                <p className="text-3xl sm:text-4xl font-black text-white leading-none">24K</p>
                <p className="text-blue-400 text-xs font-semibold mt-1">lbs lifted</p>
                <div className="mt-3 flex items-end gap-0.5 h-8">
                  {[40, 55, 35, 70, 90, 60, 80].map((h, i) => (
                    <div key={i} className="flex-1 bg-blue-500/30 rounded-t-sm" style={{ height: `${h}%` }} />
                  ))}
                </div>
              </div>

              {/* AI Message Widget */}
              <div className="col-span-2 bg-primary/10 border border-primary/20 rounded-2xl p-4 sm:p-5">
                <div className="flex items-center gap-2 mb-2.5">
                  <Image src="/app_icon.png" alt="Iron Oracle AI" width={20} height={20} className="rounded-md" />
                  <p className="text-primary text-[10px] sm:text-xs font-bold uppercase tracking-wider">Iron Oracle AI</p>
                </div>
                <p className="text-white text-sm sm:text-base font-medium leading-snug">
                  &ldquo;You&apos;ve hit every session this week. Don&apos;t break the streak now — leg day is waiting.&rdquo;
                </p>
              </div>

              {/* Best Lift Widget */}
              <div className="bg-[#111318] border border-white/5 rounded-2xl p-4 sm:p-5">
                <p className="text-gray-500 text-[10px] sm:text-xs uppercase tracking-wider mb-2">Best Lift</p>
                <p className="text-2xl sm:text-3xl font-black text-white leading-none">
                  225<span className="text-sm font-bold text-gray-500"> lbs</span>
                </p>
                <p className="text-yellow-400 text-xs font-semibold mt-1">Bench Press PR</p>
              </div>

              {/* Next Workout Widget */}
              <div className="bg-[#111318] border border-white/5 rounded-2xl p-4 sm:p-5">
                <p className="text-gray-500 text-[10px] sm:text-xs uppercase tracking-wider mb-2">Next Workout</p>
                <p className="text-white text-sm sm:text-base font-bold">Leg Day</p>
                <p className="text-gray-500 text-xs mt-0.5">6 exercises</p>
                <div className="mt-3 w-full bg-white/5 rounded-full h-1">
                  <div className="bg-yellow-400/30 h-1 rounded-full w-0" />
                </div>
              </div>
            </div>

            {/* Text */}
            <div className="text-center lg:text-left">
              <p className="text-primary text-[11px] font-semibold uppercase tracking-widest mb-4">App Widgets</p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight mb-5">
                Your fitness,{' '}
                <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  at a glance
                </span>
              </h2>
              <p className="text-gray-400 leading-relaxed mb-8 max-w-md mx-auto lg:mx-0">
                Live home screen widgets keep your streak, weekly volume, AI coach messages, and
                next workout front and center — so there&apos;s never an excuse to forget.
              </p>
              <a
                href="https://play.google.com/store"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-primary hover:bg-orange-500 text-white font-bold px-7 py-4 rounded-xl transition-all hover:scale-105 hover:shadow-glow"
              >
                <IconPlay className="w-4 h-4 shrink-0" />
                Get the App — Free
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section id="how-it-works" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <div className="text-center mb-12 sm:mb-16">
          <p className="text-primary text-[11px] font-semibold uppercase tracking-widest mb-3">Process</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white">How It Works</h2>
        </div>

        <div className="grid sm:grid-cols-3 gap-8 sm:gap-10">
          {steps.map((step) => (
            <div key={step.number}>
              <div className="text-5xl sm:text-6xl font-black text-primary/15 mb-4 leading-none tabular-nums">{step.number}</div>
              <h3 className="text-lg sm:text-xl font-black text-white mb-3">{step.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Download CTA ── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 sm:pb-28">
        <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-gradient-to-br from-[#1A0A00] via-[#200D00] to-[#0A0A0A] border border-primary/20 px-6 sm:px-14 md:px-20 py-14 sm:py-20 text-center">
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-full max-w-lg h-64 bg-primary/10 rounded-full blur-[80px]" />
          </div>
          <div className="relative z-10">
            <Image
              src="/app_icon.png"
              alt="Iron Oracle"
              width={80}
              height={80}
              className="rounded-2xl mx-auto mb-6 shadow-[0_0_40px_rgba(255,107,53,0.3)]"
            />
            <p className="text-primary text-[11px] font-semibold uppercase tracking-widest mb-4">Ready to start?</p>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-black text-white mb-5 leading-tight">
              Stop Scrolling.<br />
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Start Lifting.
              </span>
            </h2>
            <p className="text-gray-400 max-w-md mx-auto mb-10 leading-relaxed text-sm sm:text-base">
              Download Iron Oracle for free and meet the AI coach that will never let you skip leg day again.
            </p>
            <a
              href="https://play.google.com/store"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-primary hover:bg-orange-500 text-white font-bold text-base sm:text-lg px-8 sm:px-10 py-4 sm:py-5 rounded-xl transition-all hover:scale-105 hover:shadow-[0_0_50px_rgba(255,107,53,0.5)]"
            >
              <IconPlay className="w-5 h-5 shrink-0" />
              Download Free on Google Play
            </a>
            <p className="text-gray-600 text-xs sm:text-sm mt-4">Free to download. No credit card required.</p>
          </div>
        </div>
      </section>

    </div>
  )
}
