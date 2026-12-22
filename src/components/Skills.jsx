const ROWS = [
  { cat: 'Full-Stack Web', tags: ['Laravel 10 / 12', 'Laravel Sanctum', 'React 18', 'Inertia.js', 'Express', 'Node.js', 'PHP 8.2+', 'JavaScript (ES6+)', 'Python', 'REST APIs'] },
  { cat: 'Frontend & UI', tags: ['Blade', 'EJS', 'Tailwind CSS', 'Ant Design', 'ReactFlow', 'Bootstrap 4 / 5', 'jQuery', 'HTML5', 'CSS', 'RTL & Multi-Language UI'] },
  { cat: 'Databases & Data', tags: ['MySQL', 'MongoDB', 'Relational Schema Design', 'DataTables', 'Data Visualization'] },
  { cat: 'Quality & Delivery', tags: ['QA Testing', 'ESC/POS Thermal Printing', 'DomPDF / Docx Export', 'Git Collaboration', 'Hosting & Deployment', 'Post-Launch Maintenance'] },
  { cat: 'Certifications', tags: ['QA Testing (Entsi)', 'Relational Database (Web4Jobs)', 'Data Visualization (Web4Jobs)', 'Professional English C1 (Web4Jobs)'] },
]
// testt
export default function Skills() {
  return (
    <section id="skills">
      <p className="eyebrow"><span className="kind-row">● table</span> — skills</p>
      <h2>Capabilities &amp; stack</h2>
      <div className="table-wrap">
        <table className="sql-table">
          <thead>
            <tr><th>Area</th><th>Technologies &amp; Credentials</th></tr>
          </thead>
          <tbody>
            {ROWS.map((r) => (
              <tr key={r.cat}>
                <td className="cat">{r.cat}</td>
                <td>
                  <span className="tags">
                    {r.tags.map((t) => <span key={t}>{t}</span>)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
