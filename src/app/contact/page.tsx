export default function Contact() {
  return (
    <div className="container mx-auto px-6 py-16 max-w-6xl">
      <div className="bg-brutalist-green border-4 border-black shadow-brutal-xl p-12 mb-12 rotate-[-1deg]">
        <h1 className="text-6xl font-black mb-4">CONTACT US</h1>
        <p className="text-2xl font-black">
          QUESTIONS? FEEDBACK? LET'S TALK.
        </p>
      </div>
      
      <div className="grid md:grid-cols-2 gap-8 mb-12">
        <div className="bg-white border-4 border-black shadow-brutal p-8">
          <h2 className="text-3xl font-black mb-6">GET IN TOUCH</h2>
          
          <div className="space-y-6">
            <div className="border-l-4 border-black pl-4">
              <h3 className="text-xl font-black mb-2 text-primary">EMAIL</h3>
              <a href="mailto:support@ironoracle.in" className="text-lg font-bold hover:underline">
                support@ironoracle.in
              </a>
            </div>

            <div className="border-l-4 border-black pl-4">
              <h3 className="text-xl font-black mb-2 text-primary">BUSINESS</h3>
              <a href="mailto:business@ironoracle.in" className="text-lg font-bold hover:underline">
                business@ironoracle.in
              </a>
            </div>

            <div className="border-l-4 border-black pl-4">
              <h3 className="text-xl font-black mb-2 text-primary">HOURS</h3>
              <p className="text-lg font-bold">MON - FRI: 9AM - 6PM IST</p>
              <p className="font-bold text-sm mt-2">
                RESPONSE TIME: 24-48 HOURS
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div className="bg-brutalist-pink border-4 border-black p-6 shadow-brutal">
            <h3 className="text-xl font-black mb-3">🔧 TECH SUPPORT</h3>
            <p className="font-bold text-sm">
              BUGS? ISSUES? SEND DETAILS + DEVICE INFO
            </p>
          </div>

          <div className="bg-brutalist-yellow border-4 border-black p-6 shadow-brutal">
            <h3 className="text-xl font-black mb-3">💡 IDEAS</h3>
            <p className="font-bold text-sm">
              GOT FEATURE REQUESTS? WE'RE LISTENING
            </p>
          </div>

          <div className="bg-brutalist-blue border-4 border-black p-6 shadow-brutal">
            <h3 className="text-xl font-black mb-3">💳 BILLING</h3>
            <p className="font-bold text-sm">
              SUBSCRIPTION HELP? WE'LL SORT IT OUT
            </p>
          </div>

          <div className="bg-brutalist-purple border-4 border-black p-6 shadow-brutal">
            <h3 className="text-xl font-black mb-3">🐛 BUGS</h3>
            <p className="font-bold text-sm">
              FOUND A BUG? HELP US SQUASH IT
            </p>
          </div>
        </div>
      </div>

      <div className="bg-black text-white border-4 border-black shadow-brutal-lg p-10">
        <h2 className="text-4xl font-black mb-6 text-brutalist-yellow">FAQ</h2>
        
        <div className="space-y-6">
          <div className="border-l-4 border-brutalist-yellow pl-6">
            <h4 className="text-lg font-black mb-2">HOW DO I RESET MY PASSWORD?</h4>
            <p className="font-bold">USE "FORGOT PASSWORD" ON LOGIN SCREEN. CHECK YOUR EMAIL.</p>
          </div>

          <div className="border-l-4 border-brutalist-yellow pl-6">
            <h4 className="text-lg font-black mb-2">HOW DO I CANCEL MY SUBSCRIPTION?</h4>
            <p className="font-bold">GOOGLE PLAY STORE → MENU → SUBSCRIPTIONS → IRON ORACLE → CANCEL</p>
          </div>

          <div className="border-l-4 border-brutalist-yellow pl-6">
            <h4 className="text-lg font-black mb-2">CAN I EXPORT MY DATA?</h4>
            <p className="font-bold">YES! PROFILE → SETTINGS → EXPORT DATA</p>
          </div>

          <div className="border-l-4 border-brutalist-yellow pl-6">
            <h4 className="text-lg font-black mb-2">HOW DO I DELETE MY ACCOUNT?</h4>
            <p className="font-bold">PROFILE → SETTINGS → DELETE ACCOUNT. GONE IN 30 DAYS.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
