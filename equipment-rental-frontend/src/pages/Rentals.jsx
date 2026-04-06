import { useEffect, useState } from 'react'
import { getAllRentals, createRental, returnRental, getAllEquipment } from '../services/api'

export default function Rentals() {
  const [rentals, setRentals] = useState([])
  const [equipment, setEquipment] = useState([])
  const [form, setForm] = useState({ customerId: '', equipmentId: '', startDate: '', endDate: '' })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    fetchRentals()
    fetchEquipment()
  }, [])

  const fetchRentals = async () => {
    try {
      const res = await getAllRentals()
      setRentals(res.data)
    } catch {
      setError('Failed to load rentals')
    }
  }

  const fetchEquipment = async () => {
    try {
      const res = await getAllEquipment()
      setEquipment(res.data.filter(e => e.available))
    } catch {}
  }

  const handleBook = async (e) => {
    e.preventDefault()
    try {
      await createRental(form)
      setSuccess('Rental booked successfully!')
      setForm({ customerId: '', equipmentId: '', startDate: '', endDate: '' })
      fetchRentals()
      fetchEquipment()
    } catch {
      setError('Failed to book rental')
    }
  }

  const handleReturn = async (id) => {
    try {
      await returnRental(id)
      setSuccess('Equipment returned successfully!')
      fetchRentals()
      fetchEquipment()
    } catch {
      setError('Failed to return equipment')
    }
  }

  return (
    <div className="container">
      <h2>Rentals</h2>
      {error && <p className="error">{error}</p>}
      {success && <p className="success">{success}</p>}

      <form onSubmit={handleBook} style={{ marginBottom: '30px' }}>
        <h3 style={{ marginBottom: '15px' }}>Book Rental</h3>
        <input type="number" placeholder="Customer ID" value={form.customerId}
          onChange={e => setForm({ ...form, customerId: e.target.value })} required />
        <select value={form.equipmentId} onChange={e => setForm({ ...form, equipmentId: e.target.value })} required>
          <option value="">Select Equipment</option>
          {equipment.map(e => (
            <option key={e.id} value={e.id}>{e.equipmentName} - ₹{e.pricePerDay}/day</option>
          ))}
        </select>
        <input type="date" placeholder="Start Date" value={form.startDate}
          onChange={e => setForm({ ...form, startDate: e.target.value })} required />
        <input type="date" placeholder="End Date" value={form.endDate}
          onChange={e => setForm({ ...form, endDate: e.target.value })} required />
        <button type="submit">Book Rental</button>
      </form>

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
          {rentals.map(r => (
            <tr key={r.id}>
              <td>{r.id}</td>
              <td>{r.customer?.name}</td>
              <td>{r.equipment?.equipmentName}</td>
              <td>{r.startDate}</td>
              <td>{r.endDate}</td>
              <td>{r.status}</td>
              <td>
                {r.status === 'RENTED' && (
                  <button className="btn-small" onClick={() => handleReturn(r.id)}>Return</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
