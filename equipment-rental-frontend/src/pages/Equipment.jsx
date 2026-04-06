import { useEffect, useState } from 'react'
import { getAllEquipment, addEquipment, deleteEquipment } from '../services/api'

export default function Equipment() {
  const [equipmentList, setEquipmentList] = useState([])
  const [form, setForm] = useState({ equipmentName: '', description: '', pricePerDay: '', available: true })
  const [error, setError] = useState('')
  const role = localStorage.getItem('role')

  useEffect(() => { fetchEquipment() }, [])

  const fetchEquipment = async () => {
    try {
      const res = await getAllEquipment()
      setEquipmentList(res.data)
    } catch {
      setError('Failed to load equipment')
    }
  }

  const handleAdd = async (e) => {
    e.preventDefault()
    try {
      await addEquipment({ ...form, pricePerDay: parseFloat(form.pricePerDay) })
      setForm({ equipmentName: '', description: '', pricePerDay: '', available: true })
      fetchEquipment()
    } catch {
      setError('Failed to add equipment')
    }
  }

  const handleDelete = async (id) => {
    try {
      await deleteEquipment(id)
      fetchEquipment()
    } catch {
      setError('Failed to delete equipment')
    }
  }

  return (
    <div className="container">
      <h2>Equipment List</h2>
      {error && <p className="error">{error}</p>}

      {role === 'ADMIN' && (
        <form onSubmit={handleAdd} style={{ marginBottom: '30px' }}>
          <h3 style={{ marginBottom: '15px' }}>Add Equipment</h3>
          <input type="text" placeholder="Equipment Name" value={form.equipmentName}
            onChange={e => setForm({ ...form, equipmentName: e.target.value })} required />
          <input type="text" placeholder="Description" value={form.description}
            onChange={e => setForm({ ...form, description: e.target.value })} required />
          <input type="number" placeholder="Price Per Day" value={form.pricePerDay}
            onChange={e => setForm({ ...form, pricePerDay: e.target.value })} required />
          <button type="submit">Add Equipment</button>
        </form>
      )}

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
              <td>{e.available ? '✅' : '❌'}</td>
              {role === 'ADMIN' && (
                <td>
                  <button className="btn-small btn-danger" onClick={() => handleDelete(e.id)}>Delete</button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
