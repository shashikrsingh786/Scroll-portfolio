import { cn } from '../../lib/utils';

interface BadgeProps {
    children: React.ReactNode;
    variant?: 'default' | 'outline' | 'accent';
    className?: string;
}

export default function Badge({ children, variant = 'default', className }: BadgeProps) {
    const variants = {
        default: "bg-primary/10 text-primary border border-primary/20",
        outline: "bg-transparent text-gray-300 border border-white/20",
        accent: "bg-accent/10 text-accent border border-accent/20",
    };

    return (
        <span className={cn(
            "px-3 py-1 rounded-full text-xs font-mono font-medium tracking-wide uppercase",
            variants[variant],
            className
        )}>
            {children}
        </span>
    );
}
