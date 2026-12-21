// Human-readable dates sit up front for clients & recruiters, with a subtle
// Laravel-style migration key underneath for fellow developers.
const HISTORY = [
  {
    key: '2026_06_caproces_platform',
    period: 'Jun 2026',
    role: 'Full Stack Developer · CAproces (Remote · Netherlands)',
    desc: 'Owned remote delivery for a Dutch consultancy: built a multi-page Dutch Laravel Blade marketing site with lead management and an authenticated Laravel 12, React 18, Inertia.js, Tailwind, and Ant Design compliance portal for ISO/safety handbooks — featuring versioned rich-text manuals, a ReactFlow diagram/checklist builder, SHA-256 deduplicated uploads, DomPDF & .docx exports, role-scoped ticketing, live-polling admin chat, and post-launch maintenance.',
  },
  {
    key: '2025_11_institut_decart_trainer',
    period: 'Nov 2025 — Present',
    role: "IT Trainer (Microsoft Office) · Institut Decart D'Informatique",
    desc: 'Lead practical Word, Excel, and PowerPoint training for cohorts of 10–20 adult learners, tailoring pacing and real-world exercises to mixed technical backgrounds.',
  },
  {
    key: '2024_06_marabes_group_it',
    period: 'Jun 2024 — May 2025',
    role: 'IT Specialist · Marabes Group (German-owned · English workspace)',
    desc: 'Replaced manual Excel workflows across HR, Accounting, and Management with a React, Express, and MySQL data platform; co-built an employee management app using Git; shipped 3 internal PHP/MySQL websites; and kept ~100 staff running smoothly with hardware, software, and network support.',
  },
  {
    key: '2023_11_legreenz_restaurant',
    period: 'Nov 2023 — Jan 2024 · Ongoing',
    role: 'Full Stack Developer (Freelance) · LeGreenz Restaurant',
    desc: 'Solo end-to-end delivery of an omnichannel Laravel 10 and MySQL restaurant platform: 4-language (FR/EN/ES/AR with RTL) self-service kiosk with versioned delta-sync menu caching, fingerprint-polled Cashier POS & Kitchen Display, ESC/POS thermal receipt + QR printing, shift cash drawer reconciliation, multi-language online ordering, loyalty points, prepaid client subscription wallets, supplier/inventory/nutrition ERP, and 6-role RBAC. Actively used in daily production with ongoing updates.',
  },
  {
    key: '2021_10_lineopole_trainer',
    period: 'Oct 2021 — Mar 2024',
    role: 'Programming Trainer · Lineopole Training Center',
    desc: 'Built a complete beginner programming curriculum from scratch for students aged 14+, teaching Python and algorithmic thinking to ~12-student cohorts while building, hosting, and deploying a live static web project (HTML, CSS, Bootstrap, JS, jQuery) as training material.',
  },
]

export default function Experience() {
  return (
    <section id="experience">
      <p className="eyebrow"><span className="kind-row">● table</span> — experience</p>
      <h2>Work experience</h2>
      <div className="migrations">
        {HISTORY.map((h) => (
          <div className="migration" key={h.key}>
            <span className="migration-period">{h.period}</span>
            <div className="migration-body">
              <h3>{h.role}</h3>
              <p>{h.desc}</p>
              <p className="migration-tag">migration: {h.key}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
