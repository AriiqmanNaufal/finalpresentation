import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';

const Navbar = () => {
  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/before', label: 'Before' },
    { path: '/during', label: 'During' },
    { path: '/after', label: 'After' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      style={{
        position: 'fixed',
        top: '1rem',
        left: '50%',
        transform: 'translateX(-50%)',
        padding: '0.8rem 2rem',
        display: 'flex',
        gap: '0.5rem',
        background: 'rgba(255, 255, 255, 0.9)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderRadius: '100px',
        boxShadow: '0 4px 30px rgba(131, 0, 81, 0.1)',
        border: '1px solid rgba(131, 0, 81, 0.1)',
        zIndex: 1000,
      }}
    >
      {navItems.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          style={({ isActive }) => ({
            padding: '0.6rem 1.2rem',
            borderRadius: '50px',
            fontSize: '0.9rem',
            fontWeight: 600,
            color: isActive ? '#ffffff' : '#830051',
            background: isActive ? 'linear-gradient(135deg, #830051, #a8006a)' : 'transparent',
            transition: 'all 0.3s ease',
            textDecoration: 'none',
          })}
        >
          {item.label}
        </NavLink>
      ))}
    </motion.nav>
  );
};

export default Navbar;
