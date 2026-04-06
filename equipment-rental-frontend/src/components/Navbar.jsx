import { Link, useNavigate } from 'react-router-dom'

export default function Navbar() {
  const navigate = useNavigate()
  const token = localStorage.getItem('token')

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('role')
    navigate('/login')
  }

  return (
    <nav>
      <div>
        <Link to="/equipment">Equipment</Link>
        <Link to="/rentals">Rentals</Link>
      </div>
      {token && <button onClick={handleLogout}>Logout</button>}
    </nav>
  )
}
