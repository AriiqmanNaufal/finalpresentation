import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const SkillBar = ({ label, value, delay, color }) => (
    <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay }}
        style={{ marginBottom: '1.5rem' }}
    >
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <span style={{ fontWeight: 600, color: '#1a1a2e' }}>{label}</span>
            <span style={{ color: '#830051', fontWeight: 700 }}>{value}%</span>
        </div>
        <div
            style={{
                height: '8px',
                background: '#e9ecef',
                borderRadius: '10px',
                overflow: 'hidden',
            }}
        >
            <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${value}%` }}
                transition={{ delay: delay + 0.3, duration: 1, ease: 'easeOut' }}
                style={{
                    height: '100%',
                    background: color || 'linear-gradient(90deg, #830051, #a8006a)',
                    borderRadius: '10px',
                }}
            />
        </div>
    </motion.div>
);

const Before = () => {
    const navigate = useNavigate();

    const traits = [
        { icon: '📚', label: 'Eager Learner', desc: 'Hungry for knowledge and real-world experience' },
        { icon: '💡', label: 'Full of Ideas', desc: 'Creative but needed guidance to execute' },
        { icon: '🎯', label: 'Ambitious', desc: 'Clear goals but unclear path' },
    ];

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="page-container"
            style={{ background: 'linear-gradient(180deg, #f8f9fa 0%, #ffffff 100%)' }}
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
                            background: 'rgba(131, 0, 81, 0.1)',
                            color: '#830051',
                            borderRadius: '50px',
                            fontSize: '0.9rem',
                            fontWeight: 600,
                            marginBottom: '1rem',
                        }}
                    >
                        Phase 01
                    </span>
                    <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', color: '#1a1a2e' }}>
                        Before AstraZeneca
                    </h2>
                    <p style={{ color: '#666', marginTop: '0.5rem' }}>The raw potential waiting to be unlocked</p>
                </motion.div>

                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                        gap: '2rem',
                        marginBottom: '3rem',
                    }}
                >
                    <motion.div
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="glass"
                        style={{ padding: '2rem' }}
                    >
                        <h3 style={{ marginBottom: '1.5rem', color: '#830051' }}>📊 Skill Levels</h3>
                        <SkillBar label="Technical Knowledge" value={65} delay={0.4} />
                        <SkillBar label="Practical Experience" value={20} delay={0.5} color="linear-gradient(90deg, #ffc72c, #ffdb70)" />
                        <SkillBar label="Professional Skills" value={30} delay={0.6} color="linear-gradient(90deg, #00d4aa, #00f0c0)" />
                        <SkillBar label="Confidence" value={45} delay={0.7} color="linear-gradient(90deg, #4361ee, #6b83f2)" />
                    </motion.div>

                    <motion.div
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
                    >
                        {traits.map((trait, i) => (
                            <motion.div
                                key={trait.label}
                                initial={{ x: 30, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ delay: 0.5 + i * 0.15 }}
                                whileHover={{ scale: 1.02, x: 10 }}
                                className="glass"
                                style={{
                                    padding: '1.5rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '1rem',
                                    cursor: 'default',
                                }}
                            >
                                <div
                                    style={{
                                        width: '50px',
                                        height: '50px',
                                        borderRadius: '15px',
                                        background: 'linear-gradient(135deg, #830051, #a8006a)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontSize: '1.5rem',
                                        flexShrink: 0,
                                    }}
                                >
                                    {trait.icon}
                                </div>
                                <div>
                                    <h4 style={{ color: '#1a1a2e', marginBottom: '0.25rem' }}>{trait.label}</h4>
                                    <p style={{ color: '#666', fontSize: '0.9rem' }}>{trait.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2 }}
                    style={{ textAlign: 'center' }}
                >
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => navigate('/during')}
                        style={{
                            background: 'linear-gradient(135deg, #830051, #a8006a)',
                            color: 'white',
                            boxShadow: '0 10px 30px rgba(131, 0, 81, 0.2)',
                        }}
                    >
                        See The Transformation →
                    </motion.button>
                </motion.div>
            </div>
        </motion.div>
    );
};

export default Before;
