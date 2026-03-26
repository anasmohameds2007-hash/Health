import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Users, Calendar, BarChart3 } from 'lucide-react';
import Card from '../../components/Card';
import './Home.css';

const Home = () => {
  const features = [
    {
      icon: <Heart size={40} />,
      title: 'Quality Care',
      content: 'Experience top-notch healthcare services with our expert medical professionals.'
    },
    {
      icon: <Users size={40} />,
      title: 'Expert Doctors',
      content: 'Our team of experienced doctors is dedicated to providing the best care possible.'
    },
    {
      icon: <Calendar size={40} />,
      title: 'Easy Appointments',
      content: 'Book appointments online with ease and convenience.'
    },
    {
      icon: <BarChart3 size={40} />,
      title: 'Advanced Technology',
      content: 'We use the latest technology to ensure accurate diagnoses and treatments.'
    }
  ];

  return (
    <motion.div
      className="home"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <section className="hero">
        <motion.h1
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Welcome to Healthcare Management
        </motion.h1>
        <motion.p
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          Your health is our priority. Manage your healthcare needs with ease.
        </motion.p>
        <motion.button
          className="cta-button"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          Get Started
        </motion.button>
      </section>
      <section className="features">
        <h2>Our Services</h2>
        <div className="features-grid">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 * index }}
            >
              <Card {...feature} />
            </motion.div>
          ))}
        </div>
      </section>
    </motion.div>
  );
};

export default Home;