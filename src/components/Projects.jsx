import { useState } from 'react'
import { CAPROCES_PROJECT } from '../data/caproces.js'
import { LEGREENZ_PROJECT } from '../data/legreenz.js'

const PROJECTS = [
  {
    id: 'caproces',
    kind: 'row',
    category: 'laravel',
    typeLabel: 'Laravel 12 · Blade · React 18 · EU Client',
    status: 'Production · Site + Client Portal',
    name: 'CAproces — Compliance Platform & Portal',
    summary:
      'B2B compliance consultancy platform combining a Dutch Laravel Blade website with an authenticated Laravel 12 + React 18 (Inertia.js) client portal for ISO & safety handbooks.',
    highlights: [
      { label: 'Portal core', value: 'Versioned rich manuals, ReactFlow diagrams/checklists, SHA-256 uploads, PDF/.docx export' },
      { label: 'Support & leads', value: 'Role-scoped ticketing, live-polling admin chat, RBAC & Dutch lead dashboard' },
    ],
    stack: ['Laravel 12', 'Blade', 'React 18', 'Inertia.js', 'Tailwind', 'Ant Design', 'ReactFlow', 'MySQL'],
    live: CAPROCES_PROJECT.websiteUrl,
    liveLabel: 'Visit website ↗',
    detailsSlug: CAPROCES_PROJECT.slug,
  },
  {
    id: 'marabes',
    kind: 'doc',
    category: 'mern',
    typeLabel: 'React + Express · Enterprise',
    status: 'Internal Systems',
    name: 'Marabes Group — Operations & HR Suite',
    summary:
      'Replaced manual Excel workflows across HR, Accounting, and Management with centralized web applications in an English-speaking team.',
    highlights: [
      { label: 'Delivered', value: 'Data management app, Employee system (2-dev Git team), 3 PHP portals' },
      { label: 'Environment', value: 'German-owned company (~100 staff supported)' },
    ],
    stack: ['React', 'Express', 'MySQL', 'PHP', 'Git'],
  },
  {
    id: 'legreenz',
    kind: 'row',
    category: 'laravel',
    typeLabel: 'Laravel 10 · Solo End-to-End',
    status: 'Live since Jan 2024',
    name: 'LeGreenz — Omnichannel POS, Kiosk & ERP',
    summary:
      'Omnichannel restaurant platform combining a 4-language RTL kiosk, real-time POS & kitchen display, online storefront, loyalty wallets, and financial ERP.',
    highlights: [
      { label: 'Channels', value: '4-lang RTL kiosk (delta-sync), Cashier POS (ESC/POS), KDS & web store' },
      { label: 'ERP & Loyalty', value: 'Loyalty points, prepaid wallets, supplier/stock ERP, nutrition & 6-role RBAC' },
    ],
    stack: ['Laravel 10', 'Blade', 'JavaScript', 'jQuery', 'Bootstrap 5', 'MySQL', 'ESC/POS'],
    live: LEGREENZ_PROJECT.websiteUrl,
    liveLabel: LEGREENZ_PROJECT.websiteLabel,
    detailsSlug: LEGREENZ_PROJECT.slug,
  },
  {
    id: 'novaskill',
    kind: 'doc',
    category: 'mern',
    typeLabel: 'Node.js · Express · EJS · MVC',
    status: '3-Role Training Portal',
    name: 'NovaSkill Academy — Hybrid Training Portal',
    summary:
      'Full-stack MVC web platform for certification programs, campus events, encrypted PDF courses, and end-to-end offline payment validation.',
    highlights: [
      { label: 'RBAC portals', value: 'Student (Mes cours), Instructor (scoped stats/CRUD) & Secretary admin' },
      { label: 'Workflows', value: '3-step payment stepper, bulk approvals, encrypted PDFs, receipts & CSV export' },
    ],
    stack: ['Node.js', 'Express.js', 'MySQL', 'EJS', 'Bootstrap 4.6', 'Vanilla JS'],
    // Paste your NovaSkill Academy URL below (e.g. 'https://your-novaskill-link.com'):
    live: '',
    liveLabel: 'Visit platform ↗',
  },
]

const FILTERS = [
  { id: 'all', label: 'All (4)' },
  { id: 'laravel', label: 'Laravel & MySQL (2)' },
  { id: 'mern', label: 'Node / Express & MySQL (2)' },
]

export default function Projects({ onOpenDetails }) {
  const [filter, setFilter] = useState('all')

  const visibleProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter)

  return (
    <section id="projects">
      <div className="projects-header">
        <div>
          <p className="eyebrow">
            <span className="kind-doc">● document</span> + <span className="kind-row">● table</span> — projects
          </p>
          <h2>Production work &amp; outcomes</h2>
        </div>

        <div className="project-filters" role="tablist" aria-label="Filter projects by stack">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={filter === f.id}
              className={`filter-pill${filter === f.id ? ' active' : ''}`}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="project-grid">
        {visibleProjects.map((p) => (
          <article className={`p-card p-card--${p.kind}`} key={p.id}>
            <div className="p-card-top">
              <span className="p-card-type">{p.typeLabel}</span>
              <span className="p-card-status">{p.status}</span>
            </div>

            <div className="p-card-body">
              <h3>{p.name}</h3>
              <p className="p-card-summary">{p.summary}</p>

              <dl className="p-card-meta">
                {p.highlights.map((h) => (
                  <div className="p-card-meta-row" key={h.label}>
                    <dt>{h.label}</dt>
                    <dd>{h.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="p-card-tags" aria-label="Technologies used">
                {p.stack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </div>

            <div className="p-card-footer">
              {p.detailsSlug && (
                <a
                  className="link-btn solid"
                  href={`#/projects/${p.detailsSlug}`}
                  onClick={(e) => {
                    if (onOpenDetails) {
                      e.preventDefault()
                      onOpenDetails(p.detailsSlug)
                    }
                  }}
                >
                  App details &amp; screenshots →
                </a>
              )}
              {p.live && (
                <a
                  className={p.detailsSlug ? 'link-btn' : 'link-btn solid'}
                  href={p.live}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {p.liveLabel || 'Visit website ↗'}
                </a>
              )}
              {p.repo && (
                <a
                  className="link-btn"
                  href={p.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {p.repoLabel || 'View code'}
                </a>
              )}
              {!p.detailsSlug && !p.live && !p.repo && (
                <span className="p-card-private">
                  {p.id === 'marabes' ? 'Private client / internal system' : 'Live link ready to attach'}
                </span>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
