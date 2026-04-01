import { motion } from 'framer-motion';

export default function ScrollIndicator() {
    return (
        <motion.div
            className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 cursor-pointer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
        >
            <span className="text-xs uppercase tracking-widest text-white/70">Scroll to Explore</span>
            <div className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent relative overflow-hidden">
                <motion.div
                    className="absolute top-0 left-0 w-full h-1/2 bg-white"
                    animate={{ top: ['0%', '100%'] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                />
            </div>
        </motion.div>
    );
}
