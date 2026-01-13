import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import TiltCard from '../components/TiltCard';
import FloatingParticles from '../components/FloatingParticles';
import { Sparkles } from 'lucide-react';

const Home = () => {
    const navigate = useNavigate();

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.6 }}
            className="page-container perspective-container"
            style={{
                background: 'radial-gradient(ellipse at top, #1a0b2e 0%, #0a0a0f 100%)',
            }}
        >
            <FloatingParticles />

            <motion.div
                initial={{ scale: 0.8, opacity: 0, rotateX: -30 }}
                animate={{ scale: 1, opacity: 1, rotateX: 0 }}
                transition={{ duration: 1, ease: [0.6, 0.05, 0.01, 0.9] }}
                style={{
                    maxWidth: '900px',
                    width: '100%',
                    transformStyle: 'preserve-3d',
                }}
            >
                <TiltCard tiltAmount={8}>
                    <div
                        className="glass-strong"
                        style={{
                            padding: '4rem 3rem',
                            textAlign: 'center',
                            position: 'relative',
                            overflow: 'hidden',
                        }}
                    >
                        {/* Decorative gradient orb */}
                        <div
                            style={{
                                position: 'absolute',
                                top: '-50%',
                                left: '50%',
                                transform: 'translateX(-50%)',
                                width: '600px',
                                height: '600px',
                                background: 'radial-gradient(circle, rgba(131, 0, 81, 0.3) 0%, transparent 70%)',
                                filter: 'blur(60px)',
                                pointerEvents: 'none',
                            }}
                        />

                        <motion.div
                            initial={{ scale: 0, rotate: -180 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{ duration: 0.8, delay: 0.3, type: 'spring' }}
                            style={{
                                width: '100px',
                                height: '100px',
                                margin: '0 auto 2rem',
                                borderRadius: '25px',
                                background: 'linear-gradient(135deg, #830051, #ffc72c)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                boxShadow: '0 20px 60px rgba(131, 0, 81, 0.5)',
                                transform: 'translateZ(40px)',
                            }}
                        >
                            <Sparkles size={48} color="white" />
                        </motion.div>

                        <motion.h1
                            initial={{ y: 30, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.5, duration: 0.6 }}
                            style={{
                                fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
                                marginBottom: '1rem',
                                fontWeight: 900,
                                letterSpacing: '-0.02em',
                                transform: 'translateZ(30px)',
                            }}
                        >
                            My AstraZeneca
                            <span
                                className="gradient-text"
                                style={{ display: 'block' }}
                            >
                                Journey
                            </span>
                        </motion.h1>

                        <motion.p
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.7, duration: 0.6 }}
                            style={{
                                fontSize: '1.2rem',
                                color: 'rgba(255, 255, 255, 0.7)',
                                maxWidth: '600px',
                                margin: '0 auto 3rem',
                                lineHeight: 1.6,
                                transform: 'translateZ(20px)',
                            }}
                        >
                            An immersive presentation of transformation, growth, and innovation
                            through my AstraZeneca internship experience.
                        </motion.p>

                        <motion.button
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.9, duration: 0.6 }}
                            whileHover={{
                                scale: 1.05,
                                translateZ: 20,
                                boxShadow: '0 20px 40px rgba(131, 0, 81, 0.4)',
                            }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => navigate('/before')}
                            style={{
                                padding: '1.2rem 3rem',
                                fontSize: '1.1rem',
                                background: 'linear-gradient(135deg, #830051, #a8006a)',
                                color: 'white',
                                boxShadow: '0 10px 30px rgba(131, 0, 81, 0.3)',
                                transform: 'translateZ(10px)',
                            }}
                        >
                            Begin Experience →
                        </motion.button>
                    </div>
                </TiltCard>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.2 }}
                    style={{
                        marginTop: '3rem',
                        display: 'flex',
                        justifyContent: 'center',
                        gap: '3rem',
                    }}
                >
                    {['Before', 'During', 'After'].map((step, i) => (
                        <motion.div
                            key={step}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 1.4 + i * 0.1, type: 'spring' }}
                            whileHover={{ scale: 1.1, translateZ: 10 }}
                            style={{
                                textAlign: 'center',
                                cursor: 'default',
                            }}
                        >
                            <div
                                style={{
                                    width: '14px',
                                    height: '14px',
                                    borderRadius: '50%',
                                    background: i === 0
                                        ? 'linear-gradient(135deg, #830051, #a8006a)'
                                        : 'rgba(255, 255, 255, 0.2)',
                                    margin: '0 auto 0.5rem',
                                    boxShadow: i === 0 ? '0 0 20px rgba(131, 0, 81, 0.8)' : 'none',
                                }}
                            />
                            <span
                                style={{
                                    fontSize: '0.85rem',
                                    color: 'rgba(255, 255, 255, 0.6)',
                                    fontWeight: 500,
                                }}
                            >
                                {step}
                            </span>
                        </motion.div>
                    ))}
                </motion.div>
            </motion.div>
        </motion.div>
    );
};

export default Home;
