import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, User, Edit, Trash2 } from 'lucide-react';
import Card from '../../components/Card';
import './MyAppointments.css';

const MyAppointments = () => {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    // Fetch user's appointments
    // For demo, using dummy data
    setAppointments([
      { id: 1, doctor: 'Dr. Smith', date: '2023-10-15', time: '10:00', status: 'Confirmed' },
      { id: 2, doctor: 'Dr. Johnson', date: '2023-10-20', time: '14:00', status: 'Pending' },
    ]);
  }, []);

  const handleEdit = (id) => {
    // Handle edit
    console.log('Edit appointment:', id);
  };

  const handleCancel = (id) => {
    // Handle cancel
    setAppointments(appointments.filter(app => app.id !== id));
  };

  return (
    <motion.div
      className="my-appointments"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="appointments-container">
        <motion.h1
          initial={{ y: -50 }}
          animate={{ y: 0 }}
          transition={{ delay: 0.2 }}
        >
          My Appointments
        </motion.h1>
        <div className="appointments-list">
          {appointments.map((appointment, index) => (
            <motion.div
              key={appointment.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
            >
              <Card
                title={`${appointment.doctor} - ${appointment.date}`}
                content={
                  <div className="appointment-details">
                    <p><Clock size={16} /> {appointment.time}</p>
                    <p><User size={16} /> {appointment.doctor}</p>
                    <span className={`status ${appointment.status.toLowerCase()}`}>
                      {appointment.status}
                    </span>
                  </div>
                }
                onClick={() => {}}
              />
              <div className="appointment-actions">
                <motion.button
                  className="edit-btn"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleEdit(appointment.id)}
                >
                  <Edit size={16} /> Edit
                </motion.button>
                <motion.button
                  className="cancel-btn"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleCancel(appointment.id)}
                >
                  <Trash2 size={16} /> Cancel
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
        {appointments.length === 0 && (
          <motion.p
            className="no-appointments"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            No appointments scheduled.
          </motion.p>
        )}
      </div>
    </motion.div>
  );
};

export default MyAppointments;