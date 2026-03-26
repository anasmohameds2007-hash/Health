import React from 'react';
import { motion } from 'framer-motion';
import { Users, UserCheck, Calendar, BarChart3 } from 'lucide-react';
import Card from '../../components/Card';
import Sidebar from '../../components/Sidebar';
import './Dashboard.css';

const Dashboard = () => {
  const stats = [
    {
      icon: <Users size={40} />,
      title: 'Total Patients',
      content: '1,234',
      color: '#667eea'
    },
    {
      icon: <UserCheck size={40} />,
      title: 'Active Doctors',
      content: '56',
      color: '#764ba2'
    },
    {
      icon: <Calendar size={40} />,
      title: 'Today\'s Appointments',
      content: '89',
      color: '#f093fb'
    },
    {
      icon: <BarChart3 size={40} />,
      title: 'Monthly Revenue',
      content: '$45,678',
      color: '#4facfe'
    }
  ];

  return (
    <div className="dashboard">
      <Sidebar />
      <motion.div
        className="dashboard-content"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <motion.h1
          initial={{ y: -50 }}
          animate={{ y: 0 }}
          transition={{ delay: 0.2 }}
        >
          Admin Dashboard
        </motion.h1>
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
            >
              <Card
                icon={<div style={{ color: stat.color }}>{stat.icon}</div>}
                title={stat.title}
                content={stat.content}
              />
            </motion.div>
          ))}
        </div>
        <motion.div
          className="recent-activity"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <h2>Recent Activity</h2>
          <div className="activity-list">
            <div className="activity-item">
              <span>New patient registered: John Doe</span>
              <span>2 hours ago</span>
            </div>
            <div className="activity-item">
              <span>Appointment booked with Dr. Smith</span>
              <span>4 hours ago</span>
            </div>
            <div className="activity-item">
              <span>Report generated for Q3</span>
              <span>1 day ago</span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Dashboard;