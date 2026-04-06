import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addEquipment } from '../services/equipmentService';

export default function AddEquipment() {
  const [form, setForm] = useState({ equipmentName: '', description: '', pricePerDay: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addEquipment({ ...form, pricePerDay: parseFloat(form.pricePerDay), available: true });
      setSuccess('Equipment added successfully!');
      setForm({ equipmentName: '', description: '', pricePerDay: '' });
      setTimeout(() => navigate('/equipment'), 1500);
    } catch {
      setError('Failed to add equipment');
    }
  };

  return (
    <div className="container">
      <h2>Add Equipment</h2>
      <form onSubmit={handleSubmit}>
        {error && <p className="error">{error}</p>}
        {success && <p className="success">{success}</p>}
        <input type="text" placeholder="Equipment Name" value={form.equipmentName}
          onChange={e => setForm({ ...form, equipmentName: e.target.value })} required />
        <input type="text" placeholder="Description" value={form.description}
          onChange={e => setForm({ ...form, description: e.target.value })} required />
        <input type="number" placeholder="Price Per Day (₹)" value={form.pricePerDay}
          onChange={e => setForm({ ...form, pricePerDay: e.target.value })} required />
        <button type="submit">Add Equipment</button>
      </form>
    </div>
  );
}
