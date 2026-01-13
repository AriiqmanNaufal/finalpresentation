import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import TiltCard from '../components/TiltCard';
import FloatingParticles from '../components/FloatingParticles';
import { BookOpen, Lightbulb, Target } from 'lucide-react';

const SkillBar = ({ label, value, delay, color }) => (
    <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay }}
        style={{ marginBottom: '1.5rem' }}
    >
        <div
            style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '0.5rem',
            }}
        >
            <span style={{ fontWeight: 600, color: '#ffffff' }}>{label}</span>
            <span style={{ color: color || '#ffc72c', fontWeight: 700 }}>{value}%</span>
        </div>
        <div
            style={{
                height: '8px',
                background: 'rgba(255, 255, 255, 0.1)',
                borderRadius: '10px',
                overflow: 'hidden',
            }}
        >
            <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${value}%` }}
                transition={{ delay: delay + 0.3, duration: 1.2, ease: 'easeOut' }}
                style={{
                    height: '100%',
                    background: color || 'linear-gradient(90deg, #830051, #ffc72c)',
                    borderRadius: '10px',
                    boxShadow: `0 0 10px ${color || '#ffc72c'}`,
                }}
            />
        </div>
    </motion.div>
);

const Before = () => {
    const navigate = useNavigate();

    const traits = [
        { icon: BookOpen, label: 'Eager Learner', desc: 'Hungry for knowledge and real-world experience', color: '#830051' },
        { icon: Lightbulb, label: 'Full of Ideas', desc: 'Creative but needed guidance to execute', color: '#ffc72c' },
        { icon: Target, label: 'Ambitious', desc: 'Clear goals but unclear path', color: '#00d4aa' },
    ];

    return (
        <motion.div
            initial={{ opacity: 0, rotateY: -90 }}
            animate={{ opacity: 1, rotateY: 0 }}
            exit={{ opacity: 0, rotateY: 90 }}
            transition={{ duration: 0.8, ease: [0.6, 0.05, 0.01, 0.9] }}
            className="page-container perspective-container"
            style={{
                background: 'radial-gradient(ellipse at top left, #1a0b2e 0%, #0a0a0f 100%)',
            }}
        >
            <FloatingParticles />

            <div style={{ maxWidth: '1100px', width: '100%', transformStyle: 'preserve-3d' }}>
                <motion.div
                    initial={{ y: -30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    style={{ textAlign: 'center', marginBottom: '3rem' }}
                >
                    <span
                        style={{
                            display: 'inline-block',
                            padding: '0.6rem 1.8rem',
                            background: 'rgba(131, 0, 81, 0.2)',
                            color: '#ffc72c',
                            borderRadius: '50px',
                            fontSize: '0.9rem',
                            fontWeight: 700,
                            marginBottom: '1rem',
                            border: '1px solid rgba(255, 199, 44, 0.3)',
                            backdropFilter: 'blur(10px)',
                        }}
                    >
                        PHASE 01
                    </span>
                    <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 900 }}>
                        Before AstraZeneca
                    </h2>
                    <p style={{ color: 'rgba(255, 255, 255, 0.6)', marginTop: '0.5rem' }}>
                        The raw potential waiting to be unlocked
                    </p>
                </motion.div>

                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                        gap: '2rem',
                        marginBottom: '3rem',
                    }}
                >
                    <TiltCard tiltAmount={10}>
                        <motion.div
                            initial={{ y: 50, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.5 }}
                            className="glass-strong"
                            style={{ padding: '2.5rem', height: '100%' }}
                        >
                            <h3
                                style={{
                                    marginBottom: '2rem',
                                    fontSize: '1.4rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.5rem',
                                }}
                            >
                                📊 <span className="gradient-text">Skill Levels</span>
                            </h3>
                            <SkillBar label="Technical Knowledge" value={65} delay={0.7} color="#830051" />
                            <SkillBar label="Practical Experience" value={20} delay={0.8} color="#ffc72c" />
                            <SkillBar label="Professional Skills" value={30} delay={0.9} color="#00d4aa" />
                            <SkillBar label="Confidence" value={45} delay={1.0} color="#4361ee" />
                        </motion.div>
                    </TiltCard>

                    <motion.div
                        initial={{ y: 50, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.6 }}
                        style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
                    >
                        {traits.map((trait, i) => {
                            const Icon = trait.icon;
                            return (
                                <TiltCard key={trait.label} tiltAmount={8}>
                                    <motion.div
                                        initial={{ x: 50, opacity: 0 }}
                                        animate={{ x: 0, opacity: 1 }}
                                        transition={{ delay: 0.7 + i * 0.15 }}
                                        whileHover={{ scale: 1.02 }}
                                        className="glass-strong"
                                        style={{
                                            padding: '1.5rem',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '1.2rem',
                                            cursor: 'default',
                                        }}
                                    >
                                        <div
                                            style={{
                                                width: '60px',
                                                height: '60px',
                                                borderRadius: '18px',
                                                background: `linear-gradient(135deg, ${trait.color}, ${trait.color}dd)`,
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                flexShrink: 0,
                                                boxShadow: `0 8px 24px ${trait.color}44`,
                                            }}
                                        >
                                            <Icon size={28} color="white" />
                                        </div>
                                        <div>
                                            <h4 style={{ marginBottom: '0.3rem', fontSize: '1.1rem' }}>
                                                {trait.label}
                                            </h4>
                                            <p style={{ color: 'rgba(255, 255, 255, 0.6)', fontSize: '0.9rem' }}>
                                                {trait.desc}
                                            </p>
                                        </div>
                                    </motion.div>
                                </TiltCard>
                            );
                        })}
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.3 }}
                    style={{ textAlign: 'center' }}
                >
                    <motion.button
                        whileHover={{
                            scale: 1.05,
                            translateZ: 15,
                            boxShadow: '0 20px 40px rgba(255, 199, 44, 0.4)',
                        }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => navigate('/during')}
                        style={{
                            background: 'linear-gradient(135deg, #ffc72c, #ffdb70)',
                            color: '#0a0a0f',
                            fontWeight: 700,
                            boxShadow: '0 10px 30px rgba(255, 199, 44, 0.3)',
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
