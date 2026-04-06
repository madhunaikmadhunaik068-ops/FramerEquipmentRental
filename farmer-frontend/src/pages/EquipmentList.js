import { useEffect, useState } from 'react';
import { getAllEquipment, deleteEquipment } from '../services/equipmentService';

export default function EquipmentList() {
  const [equipmentList, setEquipmentList] = useState([]);
  const [error, setError] = useState('');
  const role = localStorage.getItem('role');

  useEffect(() => { fetchEquipment(); }, []);

  const fetchEquipment = async () => {
    try {
      const res = await getAllEquipment();
      setEquipmentList(res.data);
    } catch {
      setError('Failed to load equipment');
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteEquipment(id);
      fetchEquipment();
    } catch {
      setError('Failed to delete equipment');
    }
  };

  return (
    <div className="container">
      <h2>Equipment List</h2>
      {error && <p className="error">{error}</p>}
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Description</th>
            <th>Price/Day</th>
            <th>Available</th>
            {role === 'ADMIN' && <th>Action</th>}
          </tr>
        </thead>
        <tbody>
          {equipmentList.map(e => (
            <tr key={e.id}>
              <td>{e.id}</td>
              <td>{e.equipmentName}</td>
              <td>{e.description}</td>
              <td>₹{e.pricePerDay}</td>
              <td>{e.available ? '✅ Yes' : '❌ No'}</td>
              {role === 'ADMIN' && (
                <td>
                  <button className="btn btn-red" onClick={() => handleDelete(e.id)}>Delete</button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
