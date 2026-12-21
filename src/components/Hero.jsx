export default function Hero({ onNavigate }) {
  return (
    <header className="hero wrap">
      <div className="console">
        <div className="console-bar">
          <span className="cdot" /><span className="cdot" /><span className="cdot" />
          <span style={{ marginLeft: 6 }}>portfolio.db — availability &amp; fit</span>
        </div>
        <div className="console-body">
          <p className="console-line">
            <span className="kw">db.developers.findOne</span>({'{'} name: <span className="str">'Chaymae Agardouh'</span>, stack: {'{'} <span className="kw">$in</span>: [<span className="str">'Laravel'</span>, <span className="str">'React'</span>, <span className="str">'Express'</span>] {'}'} {'}'})
          </p>
          <p className="console-line" style={{ marginBottom: 0 }}>
            → production-tested (EU &amp; Morocco) · English / French / Arabic · available for hire<span className="console-cursor" aria-hidden="true" />
          </p>
        </div>
      </div>

      <h1>I turn manual workflows and business ideas into reliable web platforms.</h1>
      <p className="hero-sub">
        Full-stack developer (Laravel, React, Express, MySQL) trusted by clients in the
        Netherlands, German-owned teams, and growing local businesses — owning everything
        from UI and database design to launch and long-term support.
      </p>
      <div className="hero-proof" aria-label="Key highlights">
        <span>EU &amp; Morocco client delivery</span>
        <span>Live production systems since 2024</span>
        <span>2.5+ yrs technical training</span>
        <span>End-to-end ownership</span>
      </div>
      <div className="hero-cta">
        <a className="btn btn-primary" href="#projects" onClick={(e) => { e.preventDefault(); onNavigate('projects') }}>
          See client work
        </a>
        <a className="btn btn-ghost" href="#contact" onClick={(e) => { e.preventDefault(); onNavigate('contact') }}>
          Discuss a role or project
        </a>
      </div>
    </header>
  )
}
