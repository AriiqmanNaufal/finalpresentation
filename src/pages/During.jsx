import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import TiltCard from '../components/TiltCard';
import FloatingParticles from '../components/FloatingParticles';
import { FlaskConical, Users, TrendingUp, Target } from 'lucide-react';

const During = () => {
    const navigate = useNavigate();
    const [activeCard, setActiveCard] = useState(null);

    const experiences = [
        {
            id: 1,
            icon: FlaskConical,
            title: 'Real Projects',
            subtitle: 'Hands-on Experience',
            description: 'Worked on production-level projects that impact real users. Learned how theory translates to practice in a global pharmaceutical company.',
            color: '#830051',
        },
        {
            id: 2,
            icon: Users,
            title: 'Team Collaboration',
            subtitle: 'Cross-functional Work',
            description: 'Collaborated with diverse teams across departments. Discovered that communication is as vital as technical skills.',
            color: '#ffc72c',
        },
        {
            id: 3,
            icon: TrendingUp,
            title: 'Professional Growth',
            subtitle: 'Skill Development',
            description: 'Received mentorship from industry experts. Developed both hard and soft skills essential for career success.',
            color: '#00d4aa',
        },
        {
            id: 4,
            icon: Target,
            title: 'Problem Solving',
            subtitle: 'Critical Thinking',
            description: 'Tackled complex challenges with creative solutions. Learned to break down problems and approach them systematically.',
            color: '#4361ee',
        },
    ];

    return (
        <motion.div
            initial={{ opacity: 0, scale: 1.2 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.8, ease: [0.6, 0.05, 0.01, 0.9] }}
            className="page-container perspective-container"
            style={{
                background: 'radial-gradient(ellipse at center, #2d0a3e 0%, #0a0a0f 100%)',
            }}
        >
            <FloatingParticles />

            <div style={{ maxWidth: '1200px', width: '100%', transformStyle: 'preserve-3d' }}>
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
                            background: 'rgba(255, 199, 44, 0.15)',
                            color: '#ffc72c',
                            borderRadius: '50px',
                            fontSize: '0.9rem',
                            fontWeight: 700,
                            marginBottom: '1rem',
                            border: '1px solid rgba(255, 199, 44, 0.3)',
                            backdropFilter: 'blur(10px)',
                        }}
                    >
                        PHASE 02
                    </span>
                    <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 900 }}>
                        During AstraZeneca
                    </h2>
                    <p style={{ color: 'rgba(255, 255, 255, 0.6)', marginTop: '0.5rem' }}>
                        The transformation in action
                    </p>
                </motion.div>

                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                        gap: '1.5rem',
                        marginBottom: '3rem',
                        transformStyle: 'preserve-3d',
                    }}
                >
                    {experiences.map((exp, i) => {
                        const Icon = exp.icon;
                        const isActive = activeCard === exp.id;

                        return (
                            <TiltCard key={exp.id} tiltAmount={isActive ? 5 : 12}>
                                <motion.div
                                    initial={{ y: 50, opacity: 0, rotateX: -20 }}
                                    animate={{ y: 0, opacity: 1, rotateX: 0 }}
                                    transition={{ delay: 0.4 + i * 0.1, duration: 0.6 }}
                                    whileHover={{ y: -10 }}
                                    onClick={() => setActiveCard(isActive ? null : exp.id)}
                                    className="glass-strong"
                                    style={{
                                        padding: '2rem',
                                        cursor: 'pointer',
                                        border: isActive ? `2px solid ${exp.color}` : '2px solid transparent',
                                        transition: 'border 0.3s ease',
                                        height: '100%',
                                        display: 'flex',
                                        flexDirection: 'column',
                                    }}
                                >
                                    <div
                                        style={{
                                            width: '70px',
                                            height: '70px',
                                            borderRadius: '20px',
                                            background: `linear-gradient(135deg, ${exp.color}, ${exp.color}dd)`,
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            marginBottom: '1.5rem',
                                            boxShadow: `0 10px 30px ${exp.color}66`,
                                            transform: 'translateZ(20px)',
                                        }}
                                    >
                                        <Icon size={32} color="white" strokeWidth={2.5} />
                                    </div>

                                    <h3 style={{ marginBottom: '0.4rem', fontSize: '1.3rem' }}>{exp.title}</h3>
                                    <p
                                        style={{
                                            fontSize: '0.85rem',
                                            color: 'rgba(255, 255, 255, 0.5)',
                                            marginBottom: '1rem',
                                        }}
                                    >
                                        {exp.subtitle}
                                    </p>

                                    <AnimatePresence>
                                        {isActive && (
                                            <motion.p
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.3 }}
                                                style={{
                                                    fontSize: '0.95rem',
                                                    lineHeight: 1.6,
                                                    color: 'rgba(255, 255, 255, 0.8)',
                                                    overflow: 'hidden',
                                                }}
                                            >
                                                {exp.description}
                                            </motion.p>
                                        )}
                                    </AnimatePresence>

                                    <motion.div
                                        animate={{ rotate: isActive ? 180 : 0 }}
                                        style={{
                                            marginTop: 'auto',
                                            paddingTop: '1rem',
                                            color: exp.color,
                                            fontWeight: 600,
                                            fontSize: '0.9rem',
                                        }}
                                    >
                                        {isActive ? '▲ Less' : '▼ More'}
                                    </motion.div>
                                </motion.div>
                            </TiltCard>
                        );
                    })}
                </div>

                <TiltCard tiltAmount={6}>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.9 }}
                        className="glass-strong"
                        style={{
                            padding: '2.5rem',
                            textAlign: 'center',
                            marginBottom: '2rem',
                            position: 'relative',
                            overflow: 'hidden',
                        }}
                    >
                        <div
                            style={{
                                position: 'absolute',
                                top: '50%',
                                left: '50%',
                                transform: 'translate(-50%, -50%)',
                                width: '400px',
                                height: '400px',
                                background: 'radial-gradient(circle, rgba(255, 199, 44, 0.15) 0%, transparent 70%)',
                                filter: 'blur(40px)',
                                pointerEvents: 'none',
                            }}
                        />
                        <h3 style={{ marginBottom: '1rem', color: '#ffc72c', fontSize: '1.5rem', fontWeight: 700 }}>
                            💡 Key Takeaway
                        </h3>
                        <p style={{ maxWidth: '700px', margin: '0 auto', lineHeight: 1.7, fontSize: '1.05rem' }}>
                            "This internship wasn't just about gaining skills—it was about discovering my potential
                            and understanding what it means to contribute to something bigger than myself."
                        </p>
                    </motion.div>
                </TiltCard>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.1 }}
                    style={{ textAlign: 'center' }}
                >
                    <motion.button
                        whileHover={{
                            scale: 1.05,
                            translateZ: 15,
                            boxShadow: '0 20px 40px rgba(0, 212, 170, 0.4)',
                        }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => navigate('/after')}
                        style={{
                            background: 'linear-gradient(135deg, #00d4aa, #00f0c0)',
                            color: '#0a0a0f',
                            fontWeight: 700,
                            boxShadow: '0 10px 30px rgba(0, 212, 170, 0.3)',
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
