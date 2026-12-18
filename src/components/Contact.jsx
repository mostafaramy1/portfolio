import { useState } from 'react'
import { profile } from '../data.js'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const [form, setForm] = useState({ name: '', message: '' })

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  // No backend: the form opens the visitor's mail app with the message pre-filled.
  const send = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Hello from ${form.name || 'your portfolio'}`)
    const body = encodeURIComponent(form.message)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  return (
    <section className="section wrap contact" id="contact">
      <header className="section__head" data-reveal>
        <span className="section__num mono">04 // contact</span>
        <h2>Let's talk</h2>
        <p className="section__aside">
          I'm looking for a front-end internship or junior role, remote or in Egypt. I'm also
          happy to talk about a project.
        </p>
      </header>

      <div className="contact__grid">
        <div data-reveal>
          <button className="contact__email" onClick={copy}>
            <span>{profile.email}</span>
            <small className="mono">{copied ? 'Copied ✓' : 'Click to copy'}</small>
          </button>

          <dl className="contact__list">
            <div>
              <dt className="mono">Phone / WhatsApp</dt>
              <dd><a href={profile.whatsapp} target="_blank" rel="noreferrer">{profile.phone}</a></dd>
            </div>
            <div>
              <dt className="mono">LinkedIn</dt>
              <dd><a href={profile.linkedin} target="_blank" rel="noreferrer">in/mostafa-ramy</a></dd>
            </div>
            <div>
              <dt className="mono">GitHub</dt>
              <dd><a href={profile.github} target="_blank" rel="noreferrer">@mostafaramy1</a></dd>
            </div>
            <div>
              <dt className="mono">Based in</dt>
              <dd>{profile.location} (UTC+2)</dd>
            </div>
          </dl>
        </div>

        <form className="form" onSubmit={send} data-reveal>
          <label>
            <span className="mono">Your name</span>
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Jane from Company"
              autoComplete="name"
            />
          </label>
          <label>
            <span className="mono">Message</span>
            <textarea
              rows="5"
              required
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="What are you working on?"
            />
          </label>
          <button className="btn btn--primary" type="submit">Open in my mail app</button>
        </form>
      </div>
    </section>
  )
}
