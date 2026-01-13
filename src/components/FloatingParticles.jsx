import React from 'react';
import { motion } from 'framer-motion';

const FloatingParticles = () => {
    const particles = Array.from({ length: 20 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 4 + 2,
        duration: Math.random() * 20 + 15,
        delay: Math.random() * 5,
    }));

    return (
        <div
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                overflow: 'hidden',
                zIndex: -1,
                pointerEvents: 'none',
            }}
        >
            {particles.map((particle) => (
                <motion.div
                    key={particle.id}
                    initial={{
                        x: `${particle.x}vw`,
                        y: `${particle.y}vh`,
                        opacity: 0.1,
                    }}
                    animate={{
                        x: [`${particle.x}vw`, `${(particle.x + 20) % 100}vw`],
                        y: [`${particle.y}vh`, `${(particle.y + 30) % 100}vh`],
                        opacity: [0.1, 0.3, 0.1],
                    }}
                    transition={{
                        duration: particle.duration,
                        repeat: Infinity,
                        delay: particle.delay,
                        ease: 'linear',
                    }}
                    style={{
                        position: 'absolute',
                        width: `${particle.size}px`,
                        height: `${particle.size}px`,
                        borderRadius: '50%',
                        background: particle.id % 3 === 0
                            ? '#830051'
                            : particle.id % 3 === 1
                                ? '#ffc72c'
                                : '#00d4aa',
                        filter: 'blur(2px)',
                    }}
                />
            ))}

            {/* Mesh gradient overlay */}
            <motion.div
                animate={{
                    background: [
                        'radial-gradient(circle at 20% 30%, rgba(131, 0, 81, 0.15) 0%, transparent 50%)',
                        'radial-gradient(circle at 80% 70%, rgba(255, 199, 44, 0.15) 0%, transparent 50%)',
                        'radial-gradient(circle at 20% 30%, rgba(131, 0, 81, 0.15) 0%, transparent 50%)',
                    ],
                }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                }}
            />
        </div>
    );
};

export default FloatingParticles;
