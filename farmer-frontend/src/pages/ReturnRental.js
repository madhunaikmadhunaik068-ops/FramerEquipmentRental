import { useEffect, useState } from 'react';
import { getAllRentals, returnRental } from '../services/rentalService';

export default function ReturnRental() {
  const [rentals, setRentals] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => { fetchRentals(); }, []);

  const fetchRentals = async () => {
    try {
      const res = await getAllRentals();
      setRentals(res.data.filter(r => r.status === 'RENTED'));
    } catch {
      setError('Failed to load rentals');
    }
  };

  const handleReturn = async (id) => {
    try {
      await returnRental(id);
      setSuccess('Equipment returned successfully!');
      fetchRentals();
    } catch {
      setError('Failed to return equipment');
    }
  };

  return (
    <div className="container">
      <h2>Return Rental</h2>
      {error && <p className="error">{error}</p>}
      {success && <p className="success">{success}</p>}
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Customer</th>
            <th>Equipment</th>
            <th>Start Date</th>
            <th>End Date</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {rentals.length === 0 ? (
            <tr><td colSpan="7" style={{ textAlign: 'center' }}>No active rentals</td></tr>
          ) : (
            rentals.map(r => (
              <tr key={r.id}>
                <td>{r.id}</td>
                <td>{r.customer?.name}</td>
                <td>{r.equipment?.equipmentName}</td>
                <td>{r.startDate}</td>
                <td>{r.endDate}</td>
                <td>{r.status}</td>
                <td>
                  <button className="btn btn-green" onClick={() => handleReturn(r.id)}>Return</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
