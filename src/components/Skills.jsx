import { skills } from '../data.js'

export default function Skills() {
  return (
    <section className="section wrap" id="skills">
      <header className="section__head" data-reveal>
        <span className="section__num mono">03 // skills</span>
        <h2>Tech I work with</h2>
        <p className="section__aside">
          Grouped by how well I actually know each one. I left out percentage bars on purpose.
        </p>
      </header>

      <div className="skills">
        {skills.map((g, i) => (
          <div className="skills__col" key={g.group} data-reveal style={{ '--d': `${i * 80}ms` }}>
            <h3 className="mono">{g.group}</h3>
            <ul>
              {g.items.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </div>
        ))}
      </div>

      <div className="also" data-reveal>
        <p>
          <span className="mono">Also:</span> problem solving, presenting my work, and turning a
          messy brief into requirements and diagrams people can build from. The blood bank project
          taught me most of that.
        </p>
      </div>
    </section>
  )
}
