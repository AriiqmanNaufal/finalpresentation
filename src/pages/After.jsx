import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import TiltCard from '../components/TiltCard';
import FloatingParticles from '../components/FloatingParticles';
import { Rocket, Globe, BookOpen, Users } from 'lucide-react';

const After = () => {
    const navigate = useNavigate();

    const skills = [
        { label: 'Technical Skills', before: 65, after: 90, color: '#830051' },
        { label: 'Practical Experience', before: 20, after: 85, color: '#ffc72c' },
        { label: 'Professional Skills', before: 30, after: 80, color: '#00d4aa' },
        { label: 'Confidence', before: 45, after: 95, color: '#4361ee' },
    ];

    const goals = [
        { icon: Rocket, text: 'Continue growing in tech/pharma', color: '#830051' },
        { icon: Globe, text: 'Impact global health initiatives', color: '#ffc72c' },
        { icon: BookOpen, text: 'Never stop learning', color: '#00d4aa' },
        { icon: Users, text: 'Mentor future interns', color: '#4361ee' },
    ];

    return (
        <motion.div
            initial={{ opacity: 0, z: -100 }}
            animate={{ opacity: 1, z: 0 }}
            exit={{ opacity: 0, z: 100 }}
            transition={{ duration: 0.8, ease: [0.6, 0.05, 0.01, 0.9] }}
            className="page-container perspective-container"
            style={{
                background: 'radial-gradient(ellipse at bottom, #1a0b2e 0%, #0a0a0f 100%)',
            }}
        >
            <FloatingParticles />

            <div style={{ maxWidth: '1100px', width: '100%', transformStyle: 'preserve-3d' }}>
                <motion.div
                    initial={{ y: -30, opacity: 0, scale: 0.9 }}
                    animate={{ y: 0, opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                    style={{ textAlign: 'center', marginBottom: '3rem' }}
                >
                    <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ delay: 0.5, type: 'spring', stiffness: 200 }}
                        style={{
                            width: '120px',
                            height: '120px',
                            margin: '0 auto 2rem',
                            borderRadius: '30px',
                            background: 'linear-gradient(135deg, #00d4aa, #00f0c0)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: '0 20px 60px rgba(0, 212, 170, 0.5)',
                        }}
                    >
                        <Rocket size={56} color="white" strokeWidth={2.5} />
                    </motion.div>

                    <span
                        style={{
                            display: 'inline-block',
                            padding: '0.6rem 1.8rem',
                            background: 'rgba(0, 212, 170, 0.15)',
                            color: '#00d4aa',
                            borderRadius: '50px',
                            fontSize: '0.9rem',
                            fontWeight: 700,
                            marginBottom: '1rem',
                            border: '1px solid rgba(0, 212, 170, 0.3)',
                            backdropFilter: 'blur(10px)',
                        }}
                    >
                        PHASE 03
                    </span>
                    <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 900 }}>
                        After AstraZeneca
                    </h2>
                    <p style={{ color: 'rgba(255, 255, 255, 0.6)', marginTop: '0.5rem' }}>
                        The evolved version, ready for the future
                    </p>
                </motion.div>

                <TiltCard tiltAmount={8}>
                    <motion.div
                        initial={{ y: 50, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.6 }}
                        className="glass-strong"
                        style={{ padding: '3rem', marginBottom: '2.5rem' }}
                    >
                        <h3
                            style={{
                                marginBottom: '2.5rem',
                                textAlign: 'center',
                                fontSize: '1.6rem',
                                fontWeight: 700,
                            }}
                        >
                            📊 <span className="gradient-text">Growth Comparison</span>
                        </h3>
                        <div style={{ display: 'grid', gap: '2rem', maxWidth: '700px', margin: '0 auto' }}>
                            {skills.map((skill, i) => (
                                <motion.div
                                    key={skill.label}
                                    initial={{ x: -50, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ delay: 0.8 + i * 0.1 }}
                                >
                                    <div
                                        style={{
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            marginBottom: '0.8rem',
                                            alignItems: 'center',
                                        }}
                                    >
                                        <span style={{ fontWeight: 600, fontSize: '1.05rem' }}>{skill.label}</span>
                                        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                                            <span style={{ color: 'rgba(255, 255, 255, 0.5)', fontSize: '0.9rem' }}>
                                                {skill.before}%
                                            </span>
                                            <span style={{ color: 'rgba(255, 255, 255, 0.3)' }}>→</span>
                                            <span
                                                style={{
                                                    color: skill.color,
                                                    fontWeight: 800,
                                                    fontSize: '1.1rem',
                                                }}
                                            >
                                                {skill.after}%
                                            </span>
                                        </div>
                                    </div>
                                    <div
                                        style={{
                                            height: '12px',
                                            background: 'rgba(255, 255, 255, 0.05)',
                                            borderRadius: '10px',
                                            overflow: 'hidden',
                                            position: 'relative',
                                        }}
                                    >
                                        <motion.div
                                            initial={{ width: `${skill.before}%` }}
                                            animate={{ width: `${skill.after}%` }}
                                            transition={{ delay: 1.2 + i * 0.15, duration: 1.5, ease: 'easeOut' }}
                                            style={{
                                                height: '100%',
                                                background: `linear-gradient(90deg, ${skill.color}88, ${skill.color})`,
                                                borderRadius: '10px',
                                                boxShadow: `0 0 20px ${skill.color}`,
                                            }}
                                        />
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </TiltCard>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.5 }}
                    style={{ marginBottom: '2.5rem' }}
                >
                    <h3
                        style={{
                            textAlign: 'center',
                            marginBottom: '2rem',
                            fontSize: '1.4rem',
                            fontWeight: 700,
                        }}
                    >
                        🎯 Future Goals
                    </h3>
                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                            gap: '1.5rem',
                        }}
                    >
                        {goals.map((goal, i) => {
                            const Icon = goal.icon;
                            return (
                                <TiltCard key={i} tiltAmount={10}>
                                    <motion.div
                                        initial={{ scale: 0, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        transition={{ delay: 1.7 + i * 0.1, type: 'spring' }}
                                        whileHover={{ scale: 1.05, y: -5 }}
                                        className="glass-strong"
                                        style={{
                                            padding: '2rem',
                                            textAlign: 'center',
                                            cursor: 'default',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            alignItems: 'center',
                                            gap: '1rem',
                                        }}
                                    >
                                        <div
                                            style={{
                                                width: '60px',
                                                height: '60px',
                                                borderRadius: '18px',
                                                background: `linear-gradient(135deg, ${goal.color}, ${goal.color}dd)`,
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                boxShadow: `0 8px 24px ${goal.color}44`,
                                            }}
                                        >
                                            <Icon size={28} color="white" strokeWidth={2.5} />
                                        </div>
                                        <p style={{ fontSize: '0.95rem', lineHeight: 1.5 }}>{goal.text}</p>
                                    </motion.div>
                                </TiltCard>
                            );
                        })}
                    </div>
                </motion.div>

                <TiltCard tiltAmount={6}>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 2.2 }}
                        className="glass-strong"
                        style={{
                            textAlign: 'center',
                            padding: '3rem',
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
                                width: '500px',
                                height: '500px',
                                background:
                                    'radial-gradient(circle, rgba(131, 0, 81, 0.2) 0%, rgba(255, 199, 44, 0.1) 50%, transparent 70%)',
                                filter: 'blur(60px)',
                                pointerEvents: 'none',
                            }}
                        />
                        <h3 style={{ marginBottom: '1rem', fontSize: '1.8rem', fontWeight: 800 }}>
                            🎉 Thank You, AstraZeneca!
                        </h3>
                        <p style={{ maxWidth: '600px', margin: '0 auto', lineHeight: 1.7, fontSize: '1.05rem' }}>
                            This experience has shaped me into a more capable, confident, and purpose-driven
                            individual. The journey continues...
                        </p>
                    </motion.div>
                </TiltCard>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 2.5 }}
                    style={{ textAlign: 'center' }}
                >
                    <motion.button
                        whileHover={{
                            scale: 1.05,
                            translateZ: 15,
                            boxShadow: '0 20px 40px rgba(131, 0, 81, 0.4)',
                        }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => navigate('/')}
                        style={{
                            background: 'transparent',
                            border: '2px solid #830051',
                            color: '#ffc72c',
                            fontWeight: 700,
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
