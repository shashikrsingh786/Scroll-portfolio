import { cn } from '../../lib/utils';

interface TimelineItemProps {
    date: string;
    title: string;
    subtitle: string;
    description?: string[];
    tags?: string[];
    isLast?: boolean;
}

export function TimelineItem({ date, title, subtitle, description, tags, isLast }: TimelineItemProps) {
    return (
        <div className="relative pl-8 md:pl-12 py-6 group">
            {/* Line */}
            {!isLast && (
                <div className="absolute left-[11px] md:left-[15px] top-6 bottom-0 w-[2px] bg-white/10 group-hover:bg-primary/50 transition-colors" />
            )}

            {/* Dot */}
            <div className="absolute left-0 top-7 w-6 h-6 rounded-full border-4 border-black bg-white/20 group-hover:bg-primary group-hover:scale-110 transition-all duration-300 shadow-[0_0_0_4px_rgba(0,0,0,1)]" />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2">
                <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">{title}</h3>
                <span className="text-sm font-mono text-gray-400 bg-white/5 px-2 py-1 rounded border border-white/5">{date}</span>
            </div>

            <p className="text-primary font-medium mb-4">{subtitle}</p>

            {description && (
                <ul className="text-gray-400 mb-4 space-y-2 list-disc pl-4 text-sm leading-relaxed">
                    {description.map((item, i) => (
                        <li key={i}>{item}</li>
                    ))}
                </ul>
            )}

            {tags && (
                <div className="flex flex-wrap gap-2">
                    {tags.map((tag) => (
                        <span key={tag} className="text-xs px-2 py-1 text-gray-300 bg-white/5 rounded-full border border-white/10">
                            {tag}
                        </span>
                    ))}
                </div>
            )}
        </div>
    );
}

export default function Timeline({ children, className }: { children: React.ReactNode, className?: string }) {
    return (
        <div className={cn("relative", className)}>
            {children}
        </div>
    );
}
