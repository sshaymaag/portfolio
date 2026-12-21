export default function Sidebar({ sections, active, onNavigate }) {
  return (
    <nav className="sidebar" aria-label="Section navigation">
      <p className="sidebar-root">portfolio.db</p>
      <ul className="sidebar-list">
        {sections.map((s) => (
          <li key={s.id}>
            <button
              className="sidebar-item"
              data-kind={s.kind}
              data-active={active === s.id}
              onClick={() => onNavigate(s.id)}
            >
              <span className="dot" aria-hidden="true" />
              {s.label}
              <span className="count">{s.count}</span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}
