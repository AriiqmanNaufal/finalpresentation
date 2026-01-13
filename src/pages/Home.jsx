import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const FloatingShapes = () => (
    <div className="floating-shapes">
        <motion.div
            className="shape"
            animate={{
                x: [0, 100, 0],
                y: [0, -50, 0],
            }}
            transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
            style={{
                width: '400px',
                height: '400px',
                background: 'linear-gradient(135deg, #830051, #ffc72c)',
                top: '-10%',
                right: '-5%',
            }}
        />
        <motion.div
            className="shape"
            animate={{
                x: [0, -80, 0],
                y: [0, 100, 0],
            }}
            transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
            style={{
                width: '300px',
                height: '300px',
                background: 'linear-gradient(135deg, #00d4aa, #4361ee)',
                bottom: '10%',
                left: '-5%',
            }}
        />
        <motion.div
            className="shape"
            animate={{
                scale: [1, 1.2, 1],
            }}
            transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
            style={{
                width: '200px',
                height: '200px',
                background: '#ffc72c',
                top: '60%',
                right: '20%',
                opacity: 0.3,
            }}
        />
    </div>
);

const Home = () => {
    const navigate = useNavigate();

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="page-container"
            style={{ background: 'linear-gradient(180deg, #ffffff 0%, #f8f9fa 100%)' }}
        >
            <FloatingShapes />

            <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.8, type: 'spring' }}
                style={{
                    width: '120px',
                    height: '120px',
                    borderRadius: '30px',
                    background: 'linear-gradient(135deg, #830051, #a8006a)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '2rem',
                    boxShadow: '0 20px 60px rgba(131, 0, 81, 0.3)',
                }}
            >
                <span style={{ fontSize: '3rem' }}>🧬</span>
            </motion.div>

            <motion.h1
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                style={{
                    fontSize: 'clamp(2.5rem, 6vw, 4rem)',
                    marginBottom: '1rem',
                    color: '#1a1a2e',
                    textAlign: 'center',
                }}
            >
                My AstraZeneca
                <span
                    style={{
                        display: 'block',
                        background: 'linear-gradient(135deg, #830051, #ffc72c)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                    }}
                >
                    Journey
                </span>
            </motion.h1>

            <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                style={{
                    fontSize: '1.2rem',
                    color: '#666',
                    maxWidth: '500px',
                    textAlign: 'center',
                    marginBottom: '3rem',
                }}
            >
                An interactive experience showcasing my transformation through an incredible internship.
            </motion.p>

            <motion.button
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.7, duration: 0.6 }}
                whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(131, 0, 81, 0.3)' }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/before')}
                style={{
                    padding: '1rem 2.5rem',
                    fontSize: '1.1rem',
                    background: 'linear-gradient(135deg, #830051, #a8006a)',
                    color: 'white',
                    boxShadow: '0 10px 30px rgba(131, 0, 81, 0.2)',
                }}
            >
                Start Journey →
            </motion.button>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
                style={{
                    position: 'absolute',
                    bottom: '2rem',
                    display: 'flex',
                    gap: '2rem',
                }}
            >
                {['Before', 'During', 'After'].map((step, i) => (
                    <div key={step} style={{ textAlign: 'center', opacity: 0.6 }}>
                        <div
                            style={{
                                width: '12px',
                                height: '12px',
                                borderRadius: '50%',
                                background: i === 0 ? '#830051' : '#ddd',
                                margin: '0 auto 0.5rem',
                            }}
                        />
                        <span style={{ fontSize: '0.8rem', color: '#666' }}>{step}</span>
                    </div>
                ))}
            </motion.div>
        </motion.div>
    );
};

export default Home;
