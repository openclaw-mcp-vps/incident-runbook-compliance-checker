export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Incident Response
        </span>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Verify Every Runbook Step.<br />Stay Audit-Ready.
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Connect PagerDuty and Slack to automatically track incident runbook compliance, score your team&apos;s response, and generate detailed audit reports for regulated environments.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start for $79/mo
        </a>
        <div className="mt-10 grid grid-cols-3 gap-6 text-center">
          {[
            ['PagerDuty', 'Webhook integration'],
            ['Slack', 'Real-time tracking'],
            ['Audit Reports', 'PDF & JSON export'],
          ].map(([title, sub]) => (
            <div key={title} className="bg-[#161b22] border border-[#30363d] rounded-lg p-4">
              <div className="text-white font-semibold text-sm">{title}</div>
              <div className="text-[#8b949e] text-xs mt-1">{sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-xl p-8 max-w-sm mx-auto text-center">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">$79</div>
          <div className="text-[#8b949e] text-sm mb-6">/month per workspace</div>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              'Unlimited incidents tracked',
              'PagerDuty + Slack integration',
              'Runbook compliance scoring',
              'Automated audit reports',
              'Webhook real-time capture',
              'CSV, PDF & JSON exports',
              'Email support',
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            [
              'How does it integrate with PagerDuty and Slack?',
              'You register a webhook endpoint in PagerDuty and a Slack app in your workspace. Incident events and messages are captured in real time and cross-referenced against your runbook templates automatically.'
            ],
            [
              'What counts as a runbook step being completed?',
              'Each runbook step maps to a PagerDuty status change, a Slack message pattern, or a manual acknowledgment. The compliance engine checks timestamps and actors to confirm each step was executed within the required window.'
            ],
            [
              'Can I customize runbook templates for different incident severities?',
              'Yes. You can define separate runbook templates per severity (P1–P4) or per service. Each template specifies required steps, responsible roles, and time-to-complete thresholds used for scoring.'
            ],
          ].map(([q, a]) => (
            <div key={q as string} className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
              <div className="text-white font-semibold text-sm mb-2">{q}</div>
              <div className="text-[#8b949e] text-sm leading-relaxed">{a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs">
        &copy; {new Date().getFullYear()} Incident Runbook Compliance Checker. All rights reserved.
      </footer>
    </main>
  )
}
