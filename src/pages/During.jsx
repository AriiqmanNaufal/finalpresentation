import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const During = () => {
    const navigate = useNavigate();
    const [activeCard, setActiveCard] = useState(null);

    const experiences = [
        {
            id: 1,
            icon: '🔬',
            title: 'Real Projects',
            subtitle: 'Hands-on Experience',
            description: 'Worked on production-level projects that impact real users. Learned how theory translates to practice in a global pharmaceutical company.',
            color: '#830051',
        },
        {
            id: 2,
            icon: '👥',
            title: 'Team Collaboration',
            subtitle: 'Cross-functional Work',
            description: 'Collaborated with diverse teams across departments. Discovered that communication is as vital as technical skills.',
            color: '#ffc72c',
        },
        {
            id: 3,
            icon: '📈',
            title: 'Professional Growth',
            subtitle: 'Skill Development',
            description: 'Received mentorship from industry experts. Developed both hard and soft skills essential for career success.',
            color: '#00d4aa',
        },
        {
            id: 4,
            icon: '🎯',
            title: 'Problem Solving',
            subtitle: 'Critical Thinking',
            description: 'Tackled complex challenges with creative solutions. Learned to break down problems and approach them systematically.',
            color: '#4361ee',
        },
    ];

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="page-container"
            style={{
                background: 'linear-gradient(135deg, #830051 0%, #5c0039 100%)',
                color: 'white',
            }}
        >
            <div style={{ maxWidth: '1100px', width: '100%' }}>
                <motion.div
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    style={{ textAlign: 'center', marginBottom: '3rem' }}
                >
                    <span
                        style={{
                            display: 'inline-block',
                            padding: '0.5rem 1.5rem',
                            background: 'rgba(255, 199, 44, 0.2)',
                            color: '#ffc72c',
                            borderRadius: '50px',
                            fontSize: '0.9rem',
                            fontWeight: 600,
                            marginBottom: '1rem',
                        }}
                    >
                        Phase 02
                    </span>
                    <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)' }}>During AstraZeneca</h2>
                    <p style={{ opacity: 0.8, marginTop: '0.5rem' }}>The transformation in action</p>
                </motion.div>

                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                        gap: '1.5rem',
                        marginBottom: '3rem',
                    }}
                >
                    {experiences.map((exp, i) => (
                        <motion.div
                            key={exp.id}
                            initial={{ y: 50, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: i * 0.1 + 0.3 }}
                            whileHover={{ y: -10 }}
                            onClick={() => setActiveCard(activeCard === exp.id ? null : exp.id)}
                            style={{
                                background: 'rgba(255, 255, 255, 0.1)',
                                backdropFilter: 'blur(10px)',
                                borderRadius: '20px',
                                padding: '2rem',
                                cursor: 'pointer',
                                border: activeCard === exp.id ? `2px solid ${exp.color}` : '2px solid transparent',
                                transition: 'border 0.3s ease',
                            }}
                        >
                            <div
                                style={{
                                    width: '60px',
                                    height: '60px',
                                    borderRadius: '15px',
                                    background: exp.color,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '1.8rem',
                                    marginBottom: '1.5rem',
                                }}
                            >
                                {exp.icon}
                            </div>
                            <h3 style={{ marginBottom: '0.25rem' }}>{exp.title}</h3>
                            <p style={{ fontSize: '0.85rem', opacity: 0.7, marginBottom: '1rem' }}>{exp.subtitle}</p>

                            <AnimatePresence>
                                {activeCard === exp.id && (
                                    <motion.p
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        style={{ fontSize: '0.9rem', lineHeight: 1.6, overflow: 'hidden' }}
                                    >
                                        {exp.description}
                                    </motion.p>
                                )}
                            </AnimatePresence>

                            <motion.span
                                animate={{ rotate: activeCard === exp.id ? 180 : 0 }}
                                style={{ display: 'inline-block', marginTop: '1rem', opacity: 0.5 }}
                            >
                                ▼
                            </motion.span>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                    className="glass-dark"
                    style={{
                        padding: '2rem',
                        textAlign: 'center',
                        marginBottom: '2rem',
                    }}
                >
                    <h3 style={{ marginBottom: '1rem', color: '#ffc72c' }}>💡 Key Takeaway</h3>
                    <p style={{ maxWidth: '600px', margin: '0 auto', lineHeight: 1.7 }}>
                        "This internship wasn't just about gaining skills—it was about discovering my potential
                        and understanding what it means to contribute to something bigger than myself."
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.3 }}
                    style={{ textAlign: 'center' }}
                >
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => navigate('/after')}
                        style={{
                            background: '#ffc72c',
                            color: '#830051',
                            fontWeight: 700,
                            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
                        }}
                    >
                        See The Results →
                    </motion.button>
                </motion.div>
            </div>
        </motion.div>
    );
};

export default During;
