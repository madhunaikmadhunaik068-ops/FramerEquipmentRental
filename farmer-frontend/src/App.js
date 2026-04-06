import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Register from './pages/Register';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import EquipmentList from './pages/EquipmentList';
import AddEquipment from './pages/AddEquipment';
import BookRental from './pages/BookRental';
import ReturnRental from './pages/ReturnRental';

const PrivateRoute = ({ children }) => {
  return localStorage.getItem('token') ? children : <Navigate to="/login" />;
};

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
        <Route path="/equipment" element={<PrivateRoute><EquipmentList /></PrivateRoute>} />
        <Route path="/equipment/add" element={<PrivateRoute><AddEquipment /></PrivateRoute>} />
        <Route path="/rentals/book" element={<PrivateRoute><BookRental /></PrivateRoute>} />
        <Route path="/rentals/return" element={<PrivateRoute><ReturnRental /></PrivateRoute>} />
      </Routes>
    </BrowserRouter>
  );
}
