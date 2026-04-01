import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils'; // Relative import as required

interface CardProps {
    children: ReactNode;
    className?: string;
    hoverEffect?: boolean;
}

export default function Card({ children, className, hoverEffect = true }: CardProps) {
    return (
        <motion.div
            className={cn(
                "bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden",
                hoverEffect && "hover:border-primary/50 transition-colors duration-300",
                className
            )}
            whileHover={hoverEffect ? { y: -5, boxShadow: "0 10px 30px -10px rgba(0,0,0,0.5)" } : undefined}
        >
            {children}
        </motion.div>
    );
}
