import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';
import { slideInFromLeft } from '../../lib/animations';

interface SectionHeaderProps {
    title: string;
    subtitle: string;
    className?: string;
    alignment?: 'left' | 'center';
}

export default function SectionHeader({
    title,
    subtitle,
    className,
    alignment = 'left'
}: SectionHeaderProps) {
    return (
        <div className={cn(
            "mb-12 md:mb-20",
            alignment === 'center' ? 'text-center' : 'text-left',
            className
        )}
        >
            <motion.span
                variants={slideInFromLeft}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="block text-accent font-mono text-sm tracking-widest mb-2 uppercase"
            >
                {subtitle}
            </motion.span>
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-4xl md:text-6xl font-bold font-grotesk tracking-tight leading-tight"
            >
                {title}
            </motion.h2>
            {alignment === 'left' && (
                <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: 60 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                    className="h-1 bg-primary mt-4"
                />
            )}
            {alignment === 'center' && (
                <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: 60 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                    className="h-1 bg-primary mt-4 mx-auto"
                />
            )}
        </div>
    );
}
