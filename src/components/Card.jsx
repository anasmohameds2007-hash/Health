import React from 'react';
import { motion } from 'framer-motion';
import './Card.css';

const Card = ({ title, content, icon, onClick }) => {
  return (
    <motion.div
      className="card"
      whileHover={{ scale: 1.05, boxShadow: '0 10px 20px rgba(0,0,0,0.2)' }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      onClick={onClick}
    >
      {icon && <div className="card-icon">{icon}</div>}
      <h3 className="card-title">{title}</h3>
      <p className="card-content">{content}</p>
    </motion.div>
  );
};

export default Card;