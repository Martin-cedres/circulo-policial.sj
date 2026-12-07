'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { ReactNode } from 'react';

interface AnimatedSectionProps {
    children: ReactNode;
    delay?: number;
    direction?: 'up' | 'down' | 'left' | 'right' | 'none';
    className?: string;
    duration?: number;
}

export default function AnimatedSection({
    children,
    delay = 0,
    direction = 'up',
    className = "",
    duration = 0.4
}: AnimatedSectionProps) {
    const shouldReduceMotion = useReducedMotion();

    if (shouldReduceMotion || direction === 'none') {
        return <div className={className}>{children}</div>;
    }

    const directions = {
        up: { y: 16, x: 0 },
        down: { y: -16, x: 0 },
        left: { x: 16, y: 0 },
        right: { x: -16, y: 0 },
    };

    return (
        <motion.div
            initial={directions[direction]}
            whileInView={{
                x: 0,
                y: 0
            }}
            viewport={{ once: true, amount: 'some' }}
            transition={{
                duration: duration,
                delay: delay,
                ease: [0.22, 1, 0.36, 1]
            }}
            className={className}
        >
            {children}
        </motion.div>
    );
}
