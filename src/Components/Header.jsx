import './Header.css'
import { Link } from 'react-router-dom'

function Header() {
  return (
    <div className="parent">
      <div className="logo">
        <h3>VintageDesigns</h3>
      </div>
      <div className="info">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact us</Link>
      </div>
    </div>
  )
}

export default Header
