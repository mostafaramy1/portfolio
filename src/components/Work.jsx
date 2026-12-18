import { projects, moreProjects } from '../data.js'

const host = (url) => url.replace(/^https?:\/\//, '').replace(/\/$/, '')

function Shot({ p }) {
  const live = p.links.find((l) => l.label.startsWith('Live'))
  const Tag = live ? 'a' : 'div'
  return (
    <Tag
      className="shot"
      {...(live ? { href: live.href, target: '_blank', rel: 'noreferrer', 'aria-label': `Open ${p.title}` } : {})}
    >
      <div className="shot__bar mono">
        <span /><span /><span />
        <em>{live ? host(live.href) : p.id}</em>
      </div>
      <div className="shot__img">
        <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" width="1200" height="750" />
      </div>
    </Tag>
  )
}

function Links({ links }) {
  return (
    <div className="project__links">
      {links.map((l) => (
        <a
          key={l.href}
          href={l.href}
          target="_blank"
          rel="noreferrer"
          className={l.label.startsWith('Live') ? 'arrow-link' : 'arrow-link arrow-link--ghost'}
        >
          {l.label} <span aria-hidden="true">↗</span>
        </a>
      ))}
    </div>
  )
}

export default function Work() {
  return (
    <section className="section wrap" id="work">
      <header className="section__head" data-reveal>
        <span className="section__num mono">01 // work</span>
        <h2>Selected work</h2>
        <p className="section__aside">
          Things I've built and shipped, from team projects to a real store. Every one is live, so
          you can click through and try it.
        </p>
      </header>

      <div className="projects">
        {projects.map((p, i) => (
          <article className="project" id={p.id} key={p.id} data-reveal>
            <div className="project__grid">
              <div className="project__main">
                <div className="project__meta mono">
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  <span>{p.year}</span>
                  <span>{p.context}</span>
                </div>
                <h3>
                  {p.title} <span>{p.subtitle}</span>
                </h3>
                <p className="project__summary">{p.summary}</p>
                <ul className="project__points">
                  {p.points.map((pt) => <li key={pt}>{pt}</li>)}
                </ul>
                <ul className="tags">
                  {p.stack.map((s) => <li key={s}>{s}</li>)}
                </ul>
                <Links links={p.links} />
              </div>
              <Shot p={p} />
            </div>
          </article>
        ))}
      </div>

      <h3 className="more__title" data-reveal>More projects</h3>
      <div className="more">
        {moreProjects.map((p, i) => (
          <article className="mini" key={p.id} data-reveal style={{ '--d': `${i * 80}ms` }}>
            <Shot p={p} />
            <div className="mini__body">
              <h4>{p.title}</h4>
              <p>{p.summary}</p>
              <ul className="tags">
                {p.stack.map((s) => <li key={s}>{s}</li>)}
              </ul>
              <Links links={p.links} />
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
