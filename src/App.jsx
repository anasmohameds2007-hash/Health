import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/public/Home';
import Login from './pages/public/Login';
import Register from './pages/public/Register';
import BookAppointment from './pages/public/BookAppointment';
import MyAppointments from './pages/public/MyAppointments';
import Profile from './pages/public/Profile';
import Dashboard from './pages/admin/Dashboard';
import Patients from './pages/admin/Patients';
import Doctors from './pages/admin/Doctors';
import Appointments from './pages/admin/Appointments';
import Reports from './pages/admin/Reports';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/book-appointment" element={<BookAppointment />} />
          <Route path="/my-appointments" element={<MyAppointments />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/admin/dashboard" element={<Dashboard />} />
          <Route path="/admin/patients" element={<Patients />} />
          <Route path="/admin/doctors" element={<Doctors />} />
          <Route path="/admin/appointments" element={<Appointments />} />
          <Route path="/admin/reports" element={<Reports />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;