import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Nav */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur border-b border-slate-100 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white text-sm font-bold">CF</span>
            </div>
            <span className="text-xl font-bold text-slate-900">ClinicFlow</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-slate-600">
            <a href="#features" className="hover:text-blue-600 transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-blue-600 transition-colors">How it works</a>
            <a href="#pricing" className="hover:text-blue-600 transition-colors">Pricing</a>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/demo" className="text-sm text-slate-600 hover:text-blue-600 transition-colors">
              Live Demo
            </Link>
            <Link
              href="/demo"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
            >
              Start Free Trial
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-28 pb-20 px-6 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-1.5 rounded-full text-sm font-medium mb-8">
            <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
            Now available — free 30-day trial
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 leading-tight mb-6">
            Fill Every Slot.<br />
            <span className="text-blue-600">Delight Every Patient.</span>
          </h1>
          <p className="text-xl text-slate-500 mb-10 max-w-2xl mx-auto">
            ClinicFlow gives independent medical clinics smart intake forms and AI-powered waitlist management — so you stop losing $300/hour to empty appointment slots.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/demo"
              className="bg-blue-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
            >
              See Live Demo →
            </Link>
            <Link
              href="/intake"
              className="border border-slate-200 text-slate-700 px-8 py-4 rounded-xl text-lg font-medium hover:border-blue-300 hover:text-blue-600 transition-colors"
            >
              Patient Intake Form
            </Link>
          </div>
          <p className="text-sm text-slate-400 mt-6">No credit card required • Setup in 10 minutes • Cancel anytime</p>
        </div>

        {/* Stats */}
        <div className="max-w-3xl mx-auto mt-16 grid grid-cols-3 gap-8">
          {[
            { value: "94%", label: "Slot fill rate" },
            { value: "$18K", label: "Avg monthly recovery" },
            { value: "4 min", label: "Avg intake time" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-bold text-slate-900">{stat.value}</div>
              <div className="text-sm text-slate-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Problem */}
      <section className="py-20 px-6 bg-slate-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Empty slots are hemorrhaging your revenue</h2>
          <p className="text-slate-400 text-lg mb-12">
            The average independent clinic loses 8–12 appointment slots per week to cancellations and no-shows.
            At $250/visit, that's <span className="text-white font-semibold">$2,000–$3,000 per week</span> walking out the door.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: "📋", title: "Paper intake forms", desc: "Staff waste 15 min per patient on paperwork that could be done at home, in advance." },
              { icon: "📵", title: "Manual waitlist calls", desc: "Someone has to call 5 people hoping one picks up. Usually nobody does. Slot stays empty." },
              { icon: "🙈", title: "No-show blindspots", desc: "You know who no-shows, but you don't know why — or who's about to do it again." },
            ].map((item) => (
              <div key={item.title} className="bg-slate-800 rounded-xl p-6 text-left">
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3 className="text-white font-semibold mb-2">{item.title}</h3>
                <p className="text-slate-400 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Everything your clinic needs</h2>
            <p className="text-slate-500 text-lg">Three powerful tools, one seamless platform</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "🩺",
                color: "blue",
                title: "Smart Intake Forms",
                features: [
                  "Custom forms per appointment type",
                  "Patients complete before arrival",
                  "Insurance verification built in",
                  "Symptom history auto-populated",
                  "HIPAA compliant, always",
                ],
              },
              {
                icon: "🤖",
                color: "emerald",
                title: "Waitlist Intelligence",
                features: [
                  "AI ranks patients by fit + urgency",
                  "Auto-texts when slot opens",
                  "One-tap confirm via SMS",
                  "Fills slots in under 4 minutes",
                  "Integrates with your existing schedule",
                ],
              },
              {
                icon: "📊",
                color: "purple",
                title: "No-Show Analytics",
                features: [
                  "Per-patient no-show score",
                  "Predict cancellations 48hrs out",
                  "Auto-add high-risk to waitlist",
                  "Monthly revenue impact report",
                  "Export to CSV or EHR",
                ],
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className={`rounded-2xl p-8 border-2 ${
                  feature.color === "blue"
                    ? "border-blue-100 bg-blue-50"
                    : feature.color === "emerald"
                    ? "border-emerald-100 bg-emerald-50"
                    : "border-purple-100 bg-purple-50"
                }`}
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{feature.title}</h3>
                <ul className="space-y-2">
                  {feature.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-slate-600">
                      <span className="text-emerald-500 mt-0.5">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-20 px-6 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Up and running in 10 minutes</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "1", title: "Set up your clinic", desc: "Import your schedule and providers. ClinicFlow syncs with Google Calendar, Epic, Athena, or any iCal feed." },
              { step: "2", title: "Patients self-complete intake", desc: "Send a link via text or email. Patients fill out forms on their phone before arrival. Done." },
              { step: "3", title: "AI fills your gaps", desc: "When a cancellation hits, ClinicFlow instantly texts the best-fit waitlist patient. Slot filled. Revenue saved." },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-slate-500 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">Trusted by independent clinics</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                quote: "We were leaving $15,000 a month on the table from no-shows. ClinicFlow filled 92% of our empty slots in the first month.",
                author: "Dr. Sarah Chen",
                role: "Founder, Riverside Family Practice",
                location: "Portland, OR",
              },
              {
                quote: "The intake forms alone saved us 2 hours of staff time every single day. Our front desk actually has breathing room now.",
                author: "Dr. Marcus Williams",
                role: "Medical Director, WestSide Urgent Care",
                location: "Austin, TX",
              },
              {
                quote: "I was skeptical about AI for our small practice. But the waitlist fills itself. It's like magic — but I know it's just good software.",
                author: "Dr. Priya Nair",
                role: "Owner, Summit Pediatrics",
                location: "Denver, CO",
              },
            ].map((t) => (
              <div key={t.author} className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-amber-400 text-sm">★</span>
                  ))}
                </div>
                <p className="text-slate-600 text-sm mb-4 italic">&ldquo;{t.quote}&rdquo;</p>
                <div>
                  <div className="font-semibold text-slate-900 text-sm">{t.author}</div>
                  <div className="text-slate-500 text-xs">{t.role}</div>
                  <div className="text-slate-400 text-xs">{t.location}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-6 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Simple, honest pricing</h2>
            <p className="text-slate-500">All plans include a 30-day free trial. No contracts.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: "Starter",
                price: "$49",
                period: "/mo",
                desc: "Perfect for solo practitioners",
                highlight: false,
                features: [
                  "1 provider",
                  "Smart intake forms",
                  "Basic waitlist (up to 50 patients)",
                  "No-show tracking",
                  "Email support",
                ],
              },
              {
                name: "Growth",
                price: "$99",
                period: "/mo",
                desc: "For growing practices",
                highlight: true,
                features: [
                  "Up to 5 providers",
                  "AI-powered waitlist",
                  "Unlimited waitlist patients",
                  "Advanced no-show analytics",
                  "SMS notifications included",
                  "Priority support",
                ],
              },
              {
                name: "Practice",
                price: "$249",
                period: "/mo",
                desc: "For multi-provider clinics",
                highlight: false,
                features: [
                  "Unlimited providers",
                  "Everything in Growth",
                  "EHR integrations (Epic, Athena)",
                  "Custom intake templates",
                  "Revenue recovery reports",
                  "Dedicated account manager",
                ],
              },
            ].map((plan) => (
              <div
                key={plan.name}
                className={`rounded-2xl p-8 ${
                  plan.highlight
                    ? "bg-blue-600 text-white ring-4 ring-blue-200 scale-105"
                    : "bg-white border border-slate-100"
                }`}
              >
                {plan.highlight && (
                  <div className="text-blue-200 text-xs font-semibold uppercase tracking-wider mb-4">Most Popular</div>
                )}
                <h3 className={`text-xl font-bold mb-1 ${plan.highlight ? "text-white" : "text-slate-900"}`}>
                  {plan.name}
                </h3>
                <p className={`text-sm mb-6 ${plan.highlight ? "text-blue-200" : "text-slate-500"}`}>{plan.desc}</p>
                <div className="flex items-end gap-1 mb-6">
                  <span className={`text-4xl font-bold ${plan.highlight ? "text-white" : "text-slate-900"}`}>
                    {plan.price}
                  </span>
                  <span className={`text-sm pb-1 ${plan.highlight ? "text-blue-200" : "text-slate-400"}`}>
                    {plan.period}
                  </span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className={`flex items-start gap-2 text-sm ${plan.highlight ? "text-blue-100" : "text-slate-600"}`}>
                      <span className={`mt-0.5 ${plan.highlight ? "text-blue-200" : "text-emerald-500"}`}>✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/demo"
                  className={`block text-center py-3 rounded-xl font-semibold text-sm transition-colors ${
                    plan.highlight
                      ? "bg-white text-blue-600 hover:bg-blue-50"
                      : "bg-blue-600 text-white hover:bg-blue-700"
                  }`}
                >
                  Start Free Trial
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-blue-600">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to stop leaving money on the table?</h2>
          <p className="text-blue-200 mb-8 text-lg">
            Join 200+ independent clinics using ClinicFlow to fill slots, save time, and delight patients.
          </p>
          <Link
            href="/demo"
            className="inline-block bg-white text-blue-600 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-blue-50 transition-colors"
          >
            See Live Demo — It&apos;s Free →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-slate-900">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-blue-500 rounded flex items-center justify-center">
              <span className="text-white text-xs font-bold">CF</span>
            </div>
            <span className="text-white font-semibold">ClinicFlow</span>
          </div>
          <p className="text-slate-400 text-sm">© 2026 ClinicFlow. HIPAA compliant. Made for independent clinics.</p>
          <div className="flex gap-6 text-sm text-slate-400">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">HIPAA</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
