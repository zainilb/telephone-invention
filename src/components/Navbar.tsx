import { NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="navbar" aria-label="Main navigation">
      <div className="nav-content">
        <span className="brand">☎ Telephone</span>
        <div className="links">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/history">History</NavLink>
          <NavLink to="/importance">Importance</NavLink>
        </div>
      </div>
    </nav>
  )
}

export default Navbar