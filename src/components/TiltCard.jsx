import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const TiltCard = ({ children, className = '', style = {}, tiltAmount = 15, disabled = false }) => {
    const cardRef = useRef(null);

    // Motion values for mouse position
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    // Spring configuration for smooth, realistic motion
    const springConfig = { stiffness: 150, damping: 20 };

    // Transform mouse position to rotation values
    const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [tiltAmount, -tiltAmount]), springConfig);
    const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-tiltAmount, tiltAmount]), springConfig);

    // Add depth with translateZ
    const translateZ = useSpring(useTransform(y, [-0.5, 0.5], [20, -20]), springConfig);

    // Handle mouse move
    const handleMouseMove = (event) => {
        if (disabled) return;

        const rect = cardRef.current.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = event.clientX - rect.left;
        const mouseY = event.clientY - rect.top;

        // Normalize to -0.5 to 0.5
        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;

        x.set(xPct);
        y.set(yPct);
    };

    // Reset on mouse leave
    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                rotateX,
                rotateY,
                translateZ,
                transformStyle: 'preserve-3d',
                ...style,
            }}
            className={`preserve-3d ${className}`}
        >
            {children}
        </motion.div>
    );
};

export default TiltCard;
