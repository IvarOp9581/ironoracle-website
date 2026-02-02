export default function PrivacyPolicy() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <div className="bg-white border-4 border-black shadow-brutal-lg p-12">
        <h1 className="text-5xl font-black mb-8">PRIVACY POLICY</h1>
        <p className="text-black/80 font-bold mb-12">Last updated: February 2, 2026</p>

        <div className="space-y-8 text-black">
          <section>
            <h2 className="text-3xl font-black mb-4">INTRODUCTION</h2>
            <p className="font-bold">
            Iron Oracle ("we", "our", or "us") operates the Iron Oracle mobile application. 
            This page informs you of our policies regarding the collection, use, and disclosure 
            of personal data when you use our application and the choices you have associated with that data.
          </p>
        </section>

          <section>
            <h2 className="text-3xl font-black mb-4">INFORMATION WE COLLECT</h2>
            
            <h3 className="text-2xl font-black mb-3 bg-primary px-4 py-2 inline-block border-2 border-black mt-6">PERSONAL INFORMATION</h3>
            <p className="mb-4 font-bold">We collect the following personal information:</p>
            <ul className="list-disc list-inside space-y-2 ml-4 font-bold">
            <li>Email address (for account creation and authentication)</li>
            <li>Name (optional, for personalization)</li>
            <li>Profile information (optional)</li>
            <li>Workout data (exercises, sets, reps, weights)</li>
            <li>Progress photos (optional)</li>
          </ul>

            <h3 className="text-2xl font-black mb-3 bg-primary px-4 py-2 inline-block border-2 border-black mt-6">USAGE DATA</h3>
            <p className="mb-4 font-bold">We automatically collect certain information when you use our app:</p>
            <ul className="list-disc list-inside space-y-2 ml-4 font-bold">
            <li>Device information (model, operating system version)</li>
            <li>App usage statistics (features used, time spent)</li>
            <li>Crash reports and performance data</li>
          </ul>
        </section>

          <section>
            <h2 className="text-3xl font-black mb-4">PERMISSIONS WE REQUEST</h2>
            
            <h3 className="text-2xl font-black mb-3 bg-primary px-4 py-2 inline-block border-2 border-black mt-6">CAMERA PERMISSION</h3>
            <p className="mb-4 font-bold">
            We request camera access for the following purposes:
          </p>
            <ul className="list-disc list-inside space-y-2 ml-4 font-bold">
              <li>Taking progress photos to track your fitness transformation</li>
            <li>Uploading profile pictures</li>
            <li>Sharing workout photos with your squad</li>
          </ul>
          <p className="mt-4">
            Photos are stored securely on our servers using Supabase infrastructure with encryption. 
            You have full control over which photos to upload and can delete them at any time.
          </p>

            <h3 className="text-2xl font-black mb-3 bg-primary px-4 py-2 inline-block border-2 border-black mt-6">LOCATION PERMISSION</h3>
            <p className="mb-4 font-bold">
            We request location access to:
          </p>
            <ul className="list-disc list-inside space-y-2 ml-4 font-bold">
              <li>Find nearby gyms and fitness centers</li>
            <li>Track workout locations (optional)</li>
            <li>Provide location-based features</li>
          </ul>
          <p className="mt-4">
            Location data is not shared with third parties and is used solely for app functionality.
          </p>

            <h3 className="text-2xl font-black mb-3 bg-primary px-4 py-2 inline-block border-2 border-black mt-6">STORAGE PERMISSION</h3>
            <p className="font-bold">
            Used to save workout data and photos locally on your device for offline access.
          </p>
        </section>

          <section>
            <h2 className="text-3xl font-black mb-4">HOW WE USE YOUR INFORMATION</h2>
            <p className="mb-4 font-bold">We use the collected data for:</p>
            <ul className="list-disc list-inside space-y-2 ml-4 font-bold">
            <li>Providing and maintaining our app functionality</li>
            <li>Personalizing your experience and AI-generated content</li>
            <li>Analyzing usage patterns to improve our services</li>
            <li>Sending important notifications about your account and workouts</li>
            <li>Processing in-app purchases and subscriptions</li>
            <li>Communicating with you about updates and new features</li>
          </ul>
        </section>

          <section>
            <h2 className="text-3xl font-black mb-4">DATA STORAGE AND SECURITY</h2>
            <p className="mb-4 font-bold">
            Your data is stored securely using Supabase, a secure and reliable database platform. 
            We implement the following security measures:
          </p>
            <ul className="list-disc list-inside space-y-2 ml-4 font-bold">
              <li>Encryption of data in transit using HTTPS/TLS</li>
            <li>Encryption of data at rest</li>
            <li>Regular security audits and updates</li>
            <li>Access controls and authentication</li>
            <li>Secure password hashing</li>
          </ul>
        </section>

        <section>
          <h2 className="text-3xl font-black mb-4">THIRD-PARTY SERVICES</h2>
          <p className="mb-4 font-bold">We use the following third-party services:</p>
          
          <h3 className="text-2xl font-black mb-3 bg-primary px-4 py-2 inline-block border-2 border-black mt-6">SUPABASE</h3>
          <p className="font-bold">Database and authentication services. Data is stored on Supabase servers with encryption.</p>

          <h3 className="text-2xl font-black mb-3 bg-primary px-4 py-2 inline-block border-2 border-black mt-6">REVENUECAT</h3>
          <p className="font-bold">In-app purchase and subscription management. They process payment information according to their privacy policy.</p>

          <h3 className="text-2xl font-black mb-3 bg-primary px-4 py-2 inline-block border-2 border-black mt-6">GOOGLE PLAY SERVICES</h3>
          <p className="font-bold">For app distribution, updates, and in-app billing.</p>
        </section>

        <section>
          <h2 className="text-3xl font-black mb-4">DATA SHARING</h2>
          <p className="mb-4 font-bold">
            We do not sell, trade, or rent your personal information to third parties. 
            We may share your information only in the following circumstances:
          </p>
          <ul className="list-disc list-inside space-y-2 ml-4 font-bold">
            <li>With your explicit consent</li>
            <li>To comply with legal obligations</li>
            <li>To protect our rights and prevent fraud</li>
            <li>With service providers who assist in app operation (under strict confidentiality agreements)</li>
          </ul>
        </section>

        <section>
          <h2 className="text-3xl font-black mb-4">YOUR RIGHTS</h2>
          <p className="mb-4 font-bold">You have the following rights regarding your data:</p>
          <ul className="list-disc list-inside space-y-2 ml-4 font-bold">
            <li>Access: Request a copy of your personal data</li>
            <li>Correction: Update or correct inaccurate data</li>
            <li>Deletion: Request deletion of your account and associated data</li>
            <li>Export: Download your workout data and photos</li>
            <li>Opt-out: Unsubscribe from marketing communications</li>
          </ul>
          <p className="mt-4 font-bold">
            To exercise these rights, contact us at support@ironoracle.in
          </p>
        </section>

        <section>
          <h2 className="text-3xl font-black mb-4">CHILDREN'S PRIVACY</h2>
          <p className="font-bold">
            Our app is not intended for children under 13 years of age. We do not knowingly 
            collect personal information from children under 13. If you believe we have 
            collected information from a child under 13, please contact us immediately.
          </p>
        </section>

        <section>
          <h2 className="text-3xl font-black mb-4">DATA RETENTION</h2>
          <p className="font-bold">
            We retain your personal data only for as long as necessary to provide our services 
            and comply with legal obligations. When you delete your account, we will delete 
            your personal data within 30 days, except where we are required to retain it by law.
          </p>
        </section>

        <section>
          <h2 className="text-3xl font-black mb-4">INTERNATIONAL DATA TRANSFERS</h2>
          <p className="font-bold">
            Your data may be transferred to and stored on servers located outside your country. 
            We ensure appropriate safeguards are in place to protect your data in accordance 
            with this privacy policy.
          </p>
        </section>

        <section>
          <h2 className="text-3xl font-black mb-4">CHANGES TO THIS PRIVACY POLICY</h2>
          <p className="font-bold">
            We may update our privacy policy from time to time. We will notify you of any 
            changes by posting the new privacy policy on this page and updating the "Last updated" 
            date. Significant changes will be communicated through the app.
          </p>
        </section>

        <section>
          <h2 className="text-3xl font-black mb-4">CONTACT US</h2>
          <p className="mb-4 font-bold">
            If you have any questions about this privacy policy or our data practices, please contact us:
          </p>
          <ul className="space-y-2 font-bold">
            <li><strong>Email:</strong> support@ironoracle.in</li>
            <li><strong>Website:</strong> https://ironoracle.in</li>
          </ul>
        </section>
      </div>
      </div>
    </div>
  )
}
