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
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.6, 0.05, 0.01, 0.9] }}
      style={{
        position: 'fixed',
        top: '1.5rem',
        left: '50%',
        transform: 'translateX(-50%)',
        padding: '0.6rem 1.2rem',
        display: 'flex',
        gap: '0.5rem',
        background: 'rgba(255, 255, 255, 0.05)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderRadius: '100px',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4), inset 0 1px 1px rgba(255, 255, 255, 0.1)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        zIndex: 1000,
        transformStyle: 'preserve-3d',
      }}
      whileHover={{
        translateZ: 20,
        boxShadow: '0 12px 40px rgba(131, 0, 81, 0.3), inset 0 1px 1px rgba(255, 255, 255, 0.15)',
      }}
    >
      {navItems.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          style={({ isActive }) => ({
            padding: '0.6rem 1.4rem',
            borderRadius: '50px',
            fontSize: '0.9rem',
            fontWeight: 600,
            color: isActive ? '#ffffff' : 'rgba(255, 255, 255, 0.7)',
            background: isActive
              ? 'linear-gradient(135deg, #830051, #a8006a)'
              : 'transparent',
            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            textDecoration: 'none',
            position: 'relative',
            transform: isActive ? 'translateZ(10px)' : 'translateZ(0)',
          })}
        >
          {item.label}
        </NavLink>
      ))}
    </motion.nav>
  );
};

export default Navbar;
