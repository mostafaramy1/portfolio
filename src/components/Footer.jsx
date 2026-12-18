import { profile } from '../data.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__inner mono">
        <span>© {new Date().getFullYear()} {profile.fullName}</span>
        <span>Designed &amp; built in Damietta with React + Vite</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  )
}
