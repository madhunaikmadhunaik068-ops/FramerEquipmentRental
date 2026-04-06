import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    navigate('/login');
  };

  return (
    <nav>
      <div>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/equipment">Equipment</Link>
        {role === 'ADMIN' && <Link to="/equipment/add">Add Equipment</Link>}
        <Link to="/rentals/book">Book Rental</Link>
        <Link to="/rentals/return">Return Rental</Link>
      </div>
      {token && <button onClick={handleLogout}>Logout</button>}
    </nav>
  );
}
