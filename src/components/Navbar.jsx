import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <motion.nav
      className="navbar"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="navbar-container">
        <motion.div
          className="navbar-logo"
          whileHover={{ scale: 1.1 }}
        >
          Healthcare Management
        </motion.div>
        <div className="navbar-menu">
          <motion.ul
            className={`navbar-links ${isOpen ? 'active' : ''}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <motion.li whileHover={{ scale: 1.05 }}>
              <a href="/">Home</a>
            </motion.li>
            <motion.li whileHover={{ scale: 1.05 }}>
              <a href="/login">Login</a>
            </motion.li>
            <motion.li whileHover={{ scale: 1.05 }}>
              <a href="/register">Register</a>
            </motion.li>
          </motion.ul>
        </div>
        <div className="navbar-toggle" onClick={toggleMenu}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;