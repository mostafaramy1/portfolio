import { profile } from '../data.js'

export default function Hero() {
  return (
    <section className="hero wrap" id="top">
      <div className="hero__text">
        <h1 className="hero__title">
          Mostafa Ramy<span className="caret" aria-hidden="true" />
        </h1>
        <p className="hero__role">
          Front-End Developer <span>/</span> React <span>/</span> TypeScript
        </p>

        <p className="hero__lede">
          I build fast, clean interfaces with React. I'm a third-year Computers &amp; AI student
          at Damietta University. My latest project is{' '}
          <a href="#maharti" className="ul">Maharti</a>, a services marketplace for Egypt that I
          shipped with a team of six as our DEPI graduation project.
        </p>

        <div className="hero__actions">
          <a className="btn btn--primary" href="#work">
            View my work
            <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
          </a>
          <a className="btn" href={profile.cv} download>
            Download CV
            <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M8 2v9M4 7.5 8 11.5l4-4M3 14h10" /></svg>
          </a>
        </div>

        <div className="hero__social mono">
          <a href={profile.github} target="_blank" rel="noreferrer">github</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">linkedin</a>
          <a href={profile.whatsapp} target="_blank" rel="noreferrer">whatsapp</a>
          <a href={`mailto:${profile.email}`}>email</a>
        </div>
      </div>

      <figure className="hero__photo">
        <div className="hero__frame">
          <img src={profile.photo} alt="Portrait of Mostafa Ramy" width="864" height="1152" />
          <i className="corner tl" /><i className="corner tr" /><i className="corner bl" /><i className="corner br" />
        </div>
      </figure>

      <ul className="hero__facts">
        <li><strong>4</strong><span>projects live online,<br />click and try them</span></li>
        <li><strong>7</strong><span>role dashboards in the<br />blood bank system</span></li>
        <li><strong>DEPI</strong><span>React track graduate<br />+ Route Academy</span></li>
      </ul>
    </section>
  )
}
