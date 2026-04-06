import { useEffect, useState } from 'react';
import { getAllEquipment } from '../services/equipmentService';
import { createRental } from '../services/rentalService';

export default function BookRental() {
  const [equipment, setEquipment] = useState([]);
  const [form, setForm] = useState({ customerId: '', equipmentId: '', startDate: '', endDate: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    getAllEquipment().then(res => setEquipment(res.data.filter(e => e.available)));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createRental(form);
      setSuccess('Rental booked successfully!');
      setForm({ customerId: '', equipmentId: '', startDate: '', endDate: '' });
    } catch {
      setError('Failed to book rental. Equipment may not be available.');
    }
  };

  return (
    <div className="container">
      <h2>Book Rental</h2>
      <form onSubmit={handleSubmit}>
        {error && <p className="error">{error}</p>}
        {success && <p className="success">{success}</p>}
        <input type="number" placeholder="Customer ID" value={form.customerId}
          onChange={e => setForm({ ...form, customerId: e.target.value })} required />
        <select value={form.equipmentId} onChange={e => setForm({ ...form, equipmentId: e.target.value })} required>
          <option value="">Select Equipment</option>
          {equipment.map(e => (
            <option key={e.id} value={e.id}>{e.equipmentName} - ₹{e.pricePerDay}/day</option>
          ))}
        </select>
        <input type="date" value={form.startDate}
          onChange={e => setForm({ ...form, startDate: e.target.value })} required />
        <input type="date" value={form.endDate}
          onChange={e => setForm({ ...form, endDate: e.target.value })} required />
        <button type="submit">Book Rental</button>
      </form>
    </div>
  );
}
