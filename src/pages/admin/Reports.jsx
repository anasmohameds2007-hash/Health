import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3, TrendingUp, Users, Calendar } from 'lucide-react';
import Sidebar from '../../components/Sidebar';
import Card from '../../components/Card';
import './Reports.css';

const Reports = () => {
  const reportStats = [
    {
      icon: <Users size={40} />,
      title: 'Total Patients This Month',
      content: '456',
      change: '+12%'
    },
    {
      icon: <Calendar size={40} />,
      title: 'Appointments This Month',
      content: '1,234',
      change: '+8%'
    },
    {
      icon: <TrendingUp size={40} />,
      title: 'Revenue This Month',
      content: '$23,456',
      change: '+15%'
    },
    {
      icon: <BarChart3 size={40} />,
      title: 'Average Rating',
      content: '4.8/5',
      change: '+0.2'
    }
  ];

  return (
    <div className="reports">
      <Sidebar />
      <motion.div
        className="reports-content"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <motion.h1
          initial={{ y: -50 }}
          animate={{ y: 0 }}
          transition={{ delay: 0.2 }}
        >
          Reports & Analytics
        </motion.h1>
        <div className="reports-stats">
          {reportStats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
            >
              <Card
                icon={<div style={{ color: '#667eea' }}>{stat.icon}</div>}
                title={stat.title}
                content={
                  <div>
                    <span className="stat-value">{stat.content}</span>
                    <span className="stat-change positive">{stat.change}</span>
                  </div>
                }
              />
            </motion.div>
          ))}
        </div>
        <motion.div
          className="charts-section"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <h2>Monthly Trends</h2>
          <div className="chart-placeholder">
            <BarChart3 size={100} />
            <p>Chart visualization would go here</p>
            <small>(Using a charting library like Chart.js or Recharts)</small>
          </div>
        </motion.div>
        <motion.div
          className="export-section"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <h2>Export Reports</h2>
          <div className="export-buttons">
            <motion.button
              className="export-btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Export PDF
            </motion.button>
            <motion.button
              className="export-btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Export Excel
            </motion.button>
            <motion.button
              className="export-btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Export CSV
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Reports;