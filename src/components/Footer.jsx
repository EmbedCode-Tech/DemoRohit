import { profile } from '../data'

export default function Footer() {
  return (
    <footer className="footer">
      <span>© {new Date().getFullYear()} {profile.name.toUpperCase()}</span>
      <span>MADE WITH INTENTION <b>✳</b></span>
      <a href="#home">BACK TO TOP ↑</a>
    </footer>
  )
}
