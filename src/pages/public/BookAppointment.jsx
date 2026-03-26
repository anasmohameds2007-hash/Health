import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, User, MessageSquare } from 'lucide-react';
import './BookAppointment.css';

const BookAppointment = () => {
  const [formData, setFormData] = useState({
    doctor: '',
    date: '',
    time: '',
    reason: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle booking logic
    console.log('Book Appointment:', formData);
  };

  return (
    <motion.div
      className="book-appointment"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="appointment-container">
        <motion.h1
          initial={{ y: -50 }}
          animate={{ y: 0 }}
          transition={{ delay: 0.2 }}
        >
          Book an Appointment
        </motion.h1>
        <form onSubmit={handleSubmit} className="appointment-form">
          <motion.div
            className="form-group"
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <label htmlFor="doctor">Select Doctor</label>
            <div className="input-group">
              <User size={20} />
              <select
                id="doctor"
                name="doctor"
                value={formData.doctor}
                onChange={handleChange}
                required
              >
                <option value="">Choose a doctor</option>
                <option value="dr-smith">Dr. Smith - Cardiology</option>
                <option value="dr-johnson">Dr. Johnson - Endocrinology</option>
              </select>
            </div>
          </motion.div>
          <motion.div
            className="form-group"
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <label htmlFor="date">Preferred Date</label>
            <div className="input-group">
              <Calendar size={20} />
              <input
                type="date"
                id="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
              />
            </div>
          </motion.div>
          <motion.div
            className="form-group"
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <label htmlFor="time">Preferred Time</label>
            <div className="input-group">
              <Clock size={20} />
              <select
                id="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                required
              >
                <option value="">Choose a time</option>
                <option value="09:00">9:00 AM</option>
                <option value="10:00">10:00 AM</option>
                <option value="11:00">11:00 AM</option>
                <option value="14:00">2:00 PM</option>
                <option value="15:00">3:00 PM</option>
                <option value="16:00">4:00 PM</option>
              </select>
            </div>
          </motion.div>
          <motion.div
            className="form-group"
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <label htmlFor="reason">Reason for Visit</label>
            <div className="input-group">
              <MessageSquare size={20} />
              <textarea
                id="reason"
                name="reason"
                value={formData.reason}
                onChange={handleChange}
                placeholder="Describe your symptoms or reason for the appointment"
                rows="4"
              />
            </div>
          </motion.div>
          <motion.button
            type="submit"
            className="book-button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            Book Appointment
          </motion.button>
        </form>
      </div>
    </motion.div>
  );
};

export default BookAppointment;