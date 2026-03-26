import React from 'react';
import { motion } from 'framer-motion';
import { Home, Users, UserCheck, Calendar, BarChart3 } from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
  const menuItems = [
    { icon: Home, label: 'Dashboard', path: '/admin/dashboard' },
    { icon: Users, label: 'Patients', path: '/admin/patients' },
    { icon: UserCheck, label: 'Doctors', path: '/admin/doctors' },
    { icon: Calendar, label: 'Appointments', path: '/admin/appointments' },
    { icon: BarChart3, label: 'Reports', path: '/admin/reports' },
  ];

  return (
    <motion.div
      className="sidebar"
      initial={{ x: -250 }}
      animate={{ x: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="sidebar-header">
        <h2>Admin Panel</h2>
      </div>
      <ul className="sidebar-menu">
        {menuItems.map((item, index) => (
          <motion.li
            key={item.label}
            className="sidebar-item"
            whileHover={{ scale: 1.05, backgroundColor: '#e0e0e0' }}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <item.icon size={20} />
            <span>{item.label}</span>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
};

export default Sidebar;