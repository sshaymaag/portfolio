import { useEffect, useState } from 'react'

function resolveAssetPath(path) {
  if (!path) return ''
  if (/^https?:\/\//i.test(path)) return path
  const base = import.meta.env.BASE_URL || '/'
  return `${base.replace(/\/?$/, '/')}${path.replace(/^\/+/, '')}`
}

function ScreenshotCard({ shot, onZoom }) {
  const [missing, setMissing] = useState(false)
  const src = resolveAssetPath(shot.image)

  return (
    <article className="shot-card">
      <div className="shot-head">
        <span className="shot-role">{shot.role}</span>
        <h3>{shot.title}</h3>
      </div>

      {!missing && src ? (
        <button
          type="button"
          className="shot-frame"
          onClick={() => onZoom({ ...shot, src })}
          aria-label={`Open larger preview of ${shot.title}`}
        >
          <img
            src={src}
            alt={shot.title}
            loading="lazy"
            onError={() => setMissing(true)}
          />
          <span className="shot-zoom-hint">Click to enlarge</span>
        </button>
      ) : (
        <div className="shot-placeholder">
          <p className="shot-placeholder-title">Screenshot slot ready</p>
          <p className="shot-placeholder-path">
            Add your image at <code>public/{shot.image}</code>
          </p>
        </div>
      )}

      <p className="shot-caption">{shot.caption}</p>
    </article>
  )
}

export default function ProjectDetail({ project, onBack }) {
  const [lightbox, setLightbox] = useState(null)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [project.slug])

  useEffect(() => {
    if (!lightbox) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightbox(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [lightbox])

  return (
    <article className="detail-page wrap">
      <div className="detail-topbar">
        <button type="button" className="btn btn-ghost detail-back" onClick={onBack}>
          ← Back to projects
        </button>
      </div>

      <header className="detail-hero">
        <p className="eyebrow">
          <span className="kind-row">● table</span> — {project.eyebrow}
        </p>
        <h1>{project.name}</h1>
        <p className="detail-tagline">{project.tagline}</p>

        {project.websiteUrl ? (
          <div className="detail-actions">
            <a
              className="btn btn-primary"
              href={project.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {project.websiteLabel || 'Visit website ↗'}
            </a>
          </div>
        ) : null}

        <div className="detail-meta-grid">
          {project.meta.map((item) => (
            <div className="detail-meta-cell" key={item.label}>
              <span className="detail-meta-label">{item.label}</span>
              <span className="detail-meta-value">{item.value}</span>
            </div>
          ))}
        </div>
      </header>

      <div className="detail-notice">
        <strong>Why this walkthrough exists:</strong> {project.accessNote}
      </div>

      <section className="detail-section">
        <p className="eyebrow">
          <span className="kind-doc">● document</span> — authenticated app architecture
        </p>
        <h2>How the web app works</h2>
        <div className="arch-grid">
          {project.architecture.map((item) => (
            <div className="arch-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="detail-section">
        <p className="eyebrow">
          <span className="kind-row">● gallery</span> — logged-in views
        </p>
        <h2>Application screens &amp; walkthrough</h2>
        <div className="shot-list">
          {project.screenshots.map((shot) => (
            <ScreenshotCard key={shot.id} shot={shot} onZoom={setLightbox} />
          ))}
        </div>
      </section>

      <div className="insert-box detail-cta">
        <h2>Interested in a similar system or full-stack role?</h2>
        <p>
          Happy to walk through the architecture, database design, and trade-offs behind{' '}
          {project.shortName || 'this system'} on a quick call or email.
        </p>
        <div className="insert-links">
          <a
            className="btn btn-primary"
            href="mailto:ch.agardouh@hotmail.com?subject=Role%20or%20Project%20Inquiry"
          >
            Email ch.agardouh@hotmail.com
          </a>
          <button type="button" className="btn btn-ghost" onClick={onBack}>
            ← Back to all projects
          </button>
        </div>
      </div>

      {lightbox && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
          onClick={() => setLightbox(null)}
        >
          <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-bar">
              <span>{lightbox.title}</span>
              <button
                type="button"
                className="lightbox-close"
                onClick={() => setLightbox(null)}
                aria-label="Close preview"
              >
                ✕ Close
              </button>
            </div>
            <img src={lightbox.src} alt={lightbox.title} />
            <p className="lightbox-caption">{lightbox.caption}</p>
          </div>
        </div>
      )}
    </article>
  )
}
