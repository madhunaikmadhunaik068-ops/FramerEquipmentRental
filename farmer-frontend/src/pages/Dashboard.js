import { useEffect, useState } from 'react';
import { getAllEquipment } from '../services/equipmentService';
import { getAllRentals } from '../services/rentalService';

export default function Dashboard() {
  const [equipmentCount, setEquipmentCount] = useState(0);
  const [availableCount, setAvailableCount] = useState(0);
  const [rentalCount, setRentalCount] = useState(0);
  const role = localStorage.getItem('role');

  useEffect(() => {
    getAllEquipment().then(res => {
      setEquipmentCount(res.data.length);
      setAvailableCount(res.data.filter(e => e.available).length);
    });
    getAllRentals().then(res => setRentalCount(res.data.length));
  }, []);

  return (
    <div className="container">
      <h2>Welcome, {role === 'ADMIN' ? 'Admin' : 'Customer'} 👋</h2>
      <div className="dashboard-cards">
        <div className="card">
          <h3>{equipmentCount}</h3>
          <p>Total Equipment</p>
        </div>
        <div className="card">
          <h3>{availableCount}</h3>
          <p>Available Equipment</p>
        </div>
        <div className="card">
          <h3>{rentalCount}</h3>
          <p>Total Rentals</p>
        </div>
      </div>
    </div>
  );
}
