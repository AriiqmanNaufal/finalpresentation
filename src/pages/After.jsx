import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const After = () => {
    const navigate = useNavigate();

    const skills = [
        { label: 'Technical Skills', before: 65, after: 90, color: '#830051' },
        { label: 'Practical Experience', before: 20, after: 85, color: '#ffc72c' },
        { label: 'Professional Skills', before: 30, after: 80, color: '#00d4aa' },
        { label: 'Confidence', before: 45, after: 95, color: '#4361ee' },
    ];

    const goals = [
        { icon: '🚀', text: 'Continue growing in the tech/pharma industry' },
        { icon: '🌍', text: 'Contribute to projects with global impact' },
        { icon: '📚', text: 'Never stop learning and evolving' },
        { icon: '🤝', text: 'Mentor others on their journey' },
    ];

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="page-container"
            style={{ background: 'linear-gradient(180deg, #1a1a2e 0%, #0f0f1a 100%)', color: 'white' }}
        >
            <div style={{ maxWidth: '1000px', width: '100%' }}>
                <motion.div
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    style={{ textAlign: 'center', marginBottom: '3rem' }}
                >
                    <span
                        style={{
                            display: 'inline-block',
                            padding: '0.5rem 1.5rem',
                            background: 'rgba(0, 212, 170, 0.2)',
                            color: '#00d4aa',
                            borderRadius: '50px',
                            fontSize: '0.9rem',
                            fontWeight: 600,
                            marginBottom: '1rem',
                        }}
                    >
                        Phase 03
                    </span>
                    <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)' }}>After AstraZeneca</h2>
                    <p style={{ opacity: 0.7, marginTop: '0.5rem' }}>The evolved version, ready for the future</p>
                </motion.div>

                <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="glass-dark"
                    style={{ padding: '2rem', marginBottom: '2rem' }}
                >
                    <h3 style={{ marginBottom: '2rem', textAlign: 'center' }}>📊 Growth Comparison</h3>
                    <div style={{ display: 'grid', gap: '1.5rem' }}>
                        {skills.map((skill, i) => (
                            <motion.div
                                key={skill.label}
                                initial={{ x: -30, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ delay: 0.3 + i * 0.1 }}
                            >
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                    <span style={{ fontWeight: 500 }}>{skill.label}</span>
                                    <span style={{ color: skill.color, fontWeight: 700 }}>
                                        {skill.before}% → {skill.after}%
                                    </span>
                                </div>
                                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                                    <div
                                        style={{
                                            flex: 1,
                                            height: '10px',
                                            background: 'rgba(255,255,255,0.1)',
                                            borderRadius: '10px',
                                            overflow: 'hidden',
                                            position: 'relative',
                                        }}
                                    >
                                        <motion.div
                                            initial={{ width: `${skill.before}%` }}
                                            animate={{ width: `${skill.after}%` }}
                                            transition={{ delay: 0.8 + i * 0.15, duration: 1.5, ease: 'easeOut' }}
                                            style={{
                                                height: '100%',
                                                background: skill.color,
                                                borderRadius: '10px',
                                            }}
                                        />
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                        gap: '1rem',
                        marginBottom: '3rem',
                    }}
                >
                    {goals.map((goal, i) => (
                        <motion.div
                            key={i}
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 1.2 + i * 0.1, type: 'spring' }}
                            whileHover={{ scale: 1.05, y: -5 }}
                            style={{
                                padding: '1.5rem',
                                background: 'rgba(255,255,255,0.05)',
                                borderRadius: '16px',
                                border: '1px solid rgba(255,255,255,0.1)',
                                textAlign: 'center',
                                cursor: 'default',
                            }}
                        >
                            <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>{goal.icon}</div>
                            <p style={{ fontSize: '0.9rem', lineHeight: 1.5 }}>{goal.text}</p>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2 }}
                    style={{
                        textAlign: 'center',
                        padding: '2rem',
                        background: 'linear-gradient(135deg, rgba(131, 0, 81, 0.3), rgba(255, 199, 44, 0.2))',
                        borderRadius: '20px',
                        marginBottom: '2rem',
                    }}
                >
                    <h3 style={{ marginBottom: '1rem' }}>🎉 Thank You, AstraZeneca!</h3>
                    <p style={{ opacity: 0.8, maxWidth: '500px', margin: '0 auto' }}>
                        This experience has shaped me into a more capable, confident, and purpose-driven individual.
                        The journey continues...
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2.3 }}
                    style={{ textAlign: 'center' }}
                >
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => navigate('/')}
                        style={{
                            background: 'transparent',
                            border: '2px solid #00d4aa',
                            color: '#00d4aa',
                        }}
                    >
                        ← Restart Journey
                    </motion.button>
                </motion.div>
            </div>
        </motion.div>
    );
};

export default After;
