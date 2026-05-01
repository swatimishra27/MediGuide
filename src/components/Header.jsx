import { Link } from 'react-router-dom'
import './Header.css'

export default function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <h1>🏥 MediGuide</h1>
        </Link>
        <nav className="nav">
          <Link to="/">Home</Link>
          <Link to="/medicines">Medicines</Link>
          <Link to="/about">About</Link>
        </nav>
      </div>
    </header>
  )
}
