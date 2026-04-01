import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { magneticButton } from '../../lib/animations';

interface ButtonProps extends HTMLMotionProps<"button"> {
    variant?: 'primary' | 'secondary' | 'outline';
    icon?: React.ReactNode;
    children: React.ReactNode;
    href?: string;
    isExternal?: boolean;
}

export default function Button({
    variant = 'primary',
    icon,
    children,
    href,
    isExternal,
    className = '',
    ...props
}: ButtonProps) {

    const baseStyles = "relative inline-flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-colors duration-300 font-grotesk text-sm uppercase tracking-wider";

    const variants = {
        primary: "bg-primary text-white hover:bg-primary/90 shadow-lg shadow-primary/25",
        secondary: "bg-secondary text-white hover:bg-secondary/90",
        outline: "border border-white/20 text-white hover:bg-white/10 backdrop-blur-sm"
    };

    const content = (
        <>
            <span>{children}</span>
            {icon && <span className="w-5 h-5">{icon}</span>}
        </>
    );

    if (href) {
        return (
            <motion.a
                href={href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                className={`${baseStyles} ${variants[variant]} ${className}`}
                variants={magneticButton}
                initial="rest"
                whileHover="hover"
                whileTap="tap"
                data-cursor="pointer"
            >
                {content}
            </motion.a>
        );
    }

    return (
        <motion.button
            className={`${baseStyles} ${variants[variant]} ${className}`}
            variants={magneticButton}
            initial="rest"
            whileHover="hover"
            whileTap="tap"
            data-cursor="pointer"
            {...props}
        >
            {content}
        </motion.button>
    );
}
