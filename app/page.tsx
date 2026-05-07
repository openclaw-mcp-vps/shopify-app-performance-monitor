export default function Home() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-20">

      {/* Hero */}
      <section className="text-center mb-20">
        <div className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-sm font-medium px-3 py-1 rounded-full mb-6">
          For Shopify stores with 10+ apps
        </div>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Stop Letting Bloated Apps<br />Kill Your Store Speed
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          See exactly which Shopify apps are slowing down your store. Track Core Web Vitals per app, get removal recommendations, and receive automated alerts before speed issues hurt your conversions.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-lg"
        >
          Start Monitoring — $19/mo
        </a>
        <p className="text-[#8b949e] text-sm mt-3">Cancel anytime. No credit card lock-in.</p>

        <div className="grid grid-cols-3 gap-6 mt-14 text-center">
          <div>
            <div className="text-2xl font-bold text-[#58a6ff]">Core Web Vitals</div>
            <div className="text-[#8b949e] text-sm mt-1">LCP, FID, CLS tracked per app</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-[#58a6ff]">Auto Alerts</div>
            <div className="text-[#8b949e] text-sm mt-1">Get notified before speed drops</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-[#58a6ff]">AI Recs</div>
            <div className="text-[#8b949e] text-sm mt-1">Know exactly what to remove</div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="border border-[#58a6ff] rounded-xl p-8 max-w-sm mx-auto bg-[#161b22]">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-wide mb-2">Pro Plan</div>
          <div className="text-4xl font-bold text-white mb-1">$19<span className="text-lg font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to keep your store fast</p>
          <ul className="space-y-3 mb-8">
            {[
              'Connect unlimited Shopify stores',
              'Per-app Core Web Vitals breakdown',
              'Google PageSpeed Insights integration',
              'Automated daily monitoring',
              'Email alerts on performance drops',
              'App removal recommendations',
              'Historical performance trends'
            ].map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block text-center bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-6">
          <div className="border border-[#30363d] rounded-lg p-6 bg-[#161b22]">
            <h3 className="font-semibold text-white mb-2">How does it measure per-app performance impact?</h3>
            <p className="text-[#8b949e] text-sm">We use the Shopify Admin API to list your installed apps, then run Google PageSpeed Insights tests with and without each app's scripts to isolate its exact contribution to load time and Core Web Vitals scores.</p>
          </div>
          <div className="border border-[#30363d] rounded-lg p-6 bg-[#161b22]">
            <h3 className="font-semibold text-white mb-2">Do I need to install anything on my Shopify store?</h3>
            <p className="text-[#8b949e] text-sm">No store-side installation required. You simply connect via Shopify OAuth and we handle the rest using public APIs and PageSpeed testing infrastructure.</p>
          </div>
          <div className="border border-[#30363d] rounded-lg p-6 bg-[#161b22]">
            <h3 className="font-semibold text-white mb-2">How often are performance checks run?</h3>
            <p className="text-[#8b949e] text-sm">Automated checks run daily by default. You can also trigger manual scans anytime from the dashboard. Alerts fire immediately when a score drops below your configured threshold.</p>
          </div>
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-sm border-t border-[#30363d] pt-8">
        <p>&copy; {new Date().getFullYear()} Shopify App Performance Monitor. All rights reserved.</p>
      </footer>
    </main>
  )
}
