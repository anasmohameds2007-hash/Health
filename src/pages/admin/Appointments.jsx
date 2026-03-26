import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Plus, Edit, Trash2, CheckCircle, XCircle } from 'lucide-react';
import Sidebar from '../../components/Sidebar';
import { appointments } from '../../services/dummyData';
import './Appointments.css';

const Appointments = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredAppointments, setFilteredAppointments] = useState(appointments);

  useEffect(() => {
    const filtered = appointments.filter(appointment =>
      appointment.patient.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appointment.doctor.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredAppointments(filtered);
  }, [searchTerm]);

  const handleAdd = () => {
    console.log('Add appointment');
  };

  const handleEdit = (id) => {
    console.log('Edit appointment:', id);
  };

  const handleDelete = (id) => {
    console.log('Delete appointment:', id);
  };

  const handleStatusChange = (id, status) => {
    console.log('Change status:', id, status);
  };

  return (
    <div className="appointments">
      <Sidebar />
      <motion.div
        className="appointments-content"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div
          className="appointments-header"
          initial={{ y: -50 }}
          animate={{ y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h1>Appointments Management</h1>
          <motion.button
            className="add-button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleAdd}
          >
            <Plus size={20} />
            Add Appointment
          </motion.button>
        </motion.div>
        <motion.div
          className="search-bar"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <div className="search-input">
            <Search size={20} />
            <input
              type="text"
              placeholder="Search appointments..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </motion.div>
        <motion.div
          className="appointments-table"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <table>
            <thead>
              <tr>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Date</th>
                <th>Time</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredAppointments.map((appointment, index) => (
                <motion.tr
                  key={appointment.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                >
                  <td>{appointment.patient}</td>
                  <td>{appointment.doctor}</td>
                  <td>{appointment.date}</td>
                  <td>{appointment.time}</td>
                  <td>
                    <span className={`status ${appointment.status.toLowerCase()}`}>
                      {appointment.status}
                    </span>
                  </td>
                  <td>
                    <motion.button
                      className="approve-btn"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => handleStatusChange(appointment.id, 'confirmed')}
                    >
                      <CheckCircle size={16} />
                    </motion.button>
                    <motion.button
                      className="reject-btn"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => handleStatusChange(appointment.id, 'cancelled')}
                    >
                      <XCircle size={16} />
                    </motion.button>
                    <motion.button
                      className="edit-btn"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => handleEdit(appointment.id)}
                    >
                      <Edit size={16} />
                    </motion.button>
                    <motion.button
                      className="delete-btn"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => handleDelete(appointment.id)}
                    >
                      <Trash2 size={16} />
                    </motion.button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Appointments;