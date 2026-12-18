import { timeline } from '../data.js'

export default function Path() {
  return (
    <section className="section wrap" id="path">
      <header className="section__head" data-reveal>
        <span className="section__num mono">02 // experience</span>
        <h2>Where I trained</h2>
        <p className="section__aside">
          University plus two training programs. I'm still a student, so most of what I build comes out of
          these programs or my own time.
        </p>
      </header>

      <ol className="timeline">
        {timeline.map((t) => (
          <li key={t.what} data-reveal>
            <span className="timeline__when mono">{t.when}</span>
            <div>
              <h3>{t.what}</h3>
              <p className="timeline__role">{t.role}</p>
              <p className="timeline__note">{t.note}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
