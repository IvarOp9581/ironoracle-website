import Link from 'next/link'

export default function Home() {
  return (
    <div className="container mx-auto px-6 py-16">
      <section className="text-center mb-20">
        <div className="inline-block bg-primary border-4 border-black shadow-brutal-xl px-12 py-8 mb-8 rotate-[-1deg]">
          <h1 className="text-7xl font-black mb-4">
            IRON ORACLE
          </h1>
          <p className="text-2xl font-black">
            AI ROASTS THAT KICK YOUR ASS TO THE GYM
          </p>
        </div>
        
        <p className="text-xl font-bold max-w-2xl mx-auto mb-12">
          NO MORE EXCUSES. NO MORE BULLSHIT. JUST BRUTAL AI MOTIVATION THAT ACTUALLY WORKS.
        </p>
        
        <div className="flex gap-6 justify-center flex-wrap">
          <a
            href="https://play.google.com/store"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-black text-white px-10 py-5 shadow-brutal brutal-button text-lg"
          >
            DOWNLOAD NOW
          </a>
          <a
            href="#features"
            className="bg-brutalist-yellow px-10 py-5 shadow-brutal brutal-button text-lg"
          >
            SEE FEATURES
          </a>
        </div>
      </section>

      <section id="features" className="grid md:grid-cols-3 gap-8 mb-20">
        <div className="bg-brutalist-pink border-4 border-black p-8 shadow-brutal rotate-[1deg] hover:rotate-0 transition-transform">
          <h3 className="text-3xl font-black mb-4">💀 AI ROASTS</h3>
          <p className="font-bold text-lg">
            SKIP A WORKOUT? GET ROASTED. AI THAT DOESN'T TAKE YOUR EXCUSES.
          </p>
        </div>
        
        <div className="bg-brutalist-green border-4 border-black p-8 shadow-brutal rotate-[-1deg] hover:rotate-0 transition-transform">
          <h3 className="text-3xl font-black mb-4">💪 TRACK EVERYTHING</h3>
          <p className="font-bold text-lg">
            EVERY REP. EVERY SET. EVERY POUND. WATCH YOUR GAINS STACK UP.
          </p>
        </div>
        
        <div className="bg-brutalist-blue border-4 border-black p-8 shadow-brutal rotate-[1deg] hover:rotate-0 transition-transform">
          <h3 className="text-3xl font-black mb-4">📸 PROGRESS PICS</h3>
          <p className="font-bold text-lg">
            DOCUMENT YOUR TRANSFORMATION. SEE THE GAINS. NO FILTERS NEEDED.
          </p>
        </div>
      </section>

      <section className="mb-20">
        <div className="bg-white border-4 border-black shadow-brutal-lg p-12">
          <h2 className="text-5xl font-black mb-8 text-center">WHAT YOU GET</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex items-start gap-4">
              <span className="text-4xl">✓</span>
              <div>
                <h4 className="font-black text-xl mb-2">PERSONALIZED ROASTS</h4>
                <p className="font-bold">AI LEARNS YOUR WEAK SPOTS AND HITS THEM HARD</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <span className="text-4xl">✓</span>
              <div>
                <h4 className="font-black text-xl mb-2">EXERCISE LIBRARY</h4>
                <p className="font-bold">THOUSANDS OF EXERCISES. PERFECT FORM. REAL RESULTS.</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <span className="text-4xl">✓</span>
              <div>
                <h4 className="font-black text-xl mb-2">WORKOUT TIMER</h4>
                <p className="font-bold">REST TIMER. WORKOUT TIMER. NO EXCUSES TIMER.</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <span className="text-4xl">✓</span>
              <div>
                <h4 className="font-black text-xl mb-2">SQUAD SUPPORT</h4>
                <p className="font-bold">CONNECT WITH GYM BROS. COMPETE. DOMINATE.</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <span className="text-4xl">✓</span>
              <div>
                <h4 className="font-black text-xl mb-2">PRO FEATURES</h4>
                <p className="font-bold">ADVANCED ANALYTICS. CUSTOM ROASTS. UNLIMITED POWER.</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <span className="text-4xl">✓</span>
              <div>
                <h4 className="font-black text-xl mb-2">NO BS</h4>
                <p className="font-bold">JUST PURE, UNFILTERED FITNESS MOTIVATION.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative">
        <div className="bg-brutalist-purple border-4 border-black shadow-brutal-xl p-16 text-center">
          <h2 className="text-6xl font-black mb-6">READY TO GET ROASTED?</h2>
          <p className="text-2xl font-bold mb-10">
            STOP SCROLLING. START LIFTING. DOWNLOAD NOW.
          </p>
          <a
            href="https://play.google.com/store"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-black text-white px-12 py-6 shadow-brutal brutal-button text-xl"
          >
            LET'S GO
          </a>
        </div>
        
        <div className="absolute -bottom-4 -right-4 bg-brutalist-yellow border-4 border-black px-6 py-3 rotate-[5deg] shadow-brutal">
          <p className="font-black text-lg">FREE TO START</p>
        </div>
      </section>
    </div>
  )
}
