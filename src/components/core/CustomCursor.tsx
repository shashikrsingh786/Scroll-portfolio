import { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';
import useMousePosition from '../../hooks/useMousePosition';

export default function CustomCursor() {
    const { x, y } = useMousePosition();
    const [isHovered, setIsHovered] = useState(false);

    const cursorX = useSpring(x, { stiffness: 150, damping: 15 });
    const cursorY = useSpring(y, { stiffness: 150, damping: 15 });

    useEffect(() => {
        cursorX.set(x);
        cursorY.set(y);
    }, [x, y, cursorX, cursorY]);

    useEffect(() => {
        const handleMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            if (target.tagName === 'A' || target.tagName === 'BUTTON' || target.getAttribute('role') === 'button' || target.closest('a') || target.closest('button')) {
                setIsHovered(true);
            } else {
                setIsHovered(false);
            }
        };

        document.addEventListener('mouseover', handleMouseOver);
        return () => document.removeEventListener('mouseover', handleMouseOver);
    }, []);

    return (
        <motion.div
            className="fixed top-0 left-0 w-8 h-8 rounded-full border border-primary/50 pointer-events-none z-50 mix-blend-difference hidden md:block"
            style={{
                translateX: cursorX,
                translateY: cursorY,
                x: -16,
                y: -16,
                scale: isHovered ? 2 : 1,
                backgroundColor: isHovered ? 'rgba(99, 102, 241, 0.2)' : 'transparent',
            }}
        />
    );
}
