// src/components/Navbar/Navbar.jsx
import { NavLink } from 'react-router-dom'
import '../assets/css/Navbar.css' // Importa el CSS de Navbar

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">MiApp</div>
      <ul className="navbar-links">
        <li>
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            Home
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/login"
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            Login
          </NavLink>
        </li>
      </ul>
    </nav>
  )
}

export default Navbar
