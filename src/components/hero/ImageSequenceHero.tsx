import { useRef, useEffect } from 'react';
import { useScroll } from 'framer-motion';
import { useImageSequence } from '../../hooks/useImageSequence';

export default function ImageSequenceHero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const frameCount = 130;
    const { images, loadingProgress, isLoading } = useImageSequence(frameCount);

    // Create a spring-like motion value for smoother frame transitions if desired, 
    // but strictly binding to scroll is usually more "connected". 
    // We'll stick to direct scroll mapping for immediate response.

    // Render loop
    useEffect(() => {
        let animationFrameId: number;

        const render = () => {
            const canvas = canvasRef.current;
            const ctx = canvas?.getContext('2d');
            if (!canvas || !ctx || images.length === 0) return;

            // Get current scroll progress (0 to 1)
            const progress = scrollYProgress.get();

            // Calculate frame index
            // Map 0-1 to 0-(frameCount-1)
            const frameIndex = Math.min(
                frameCount - 1,
                Math.max(0, Math.floor(progress * (frameCount - 1)))
            );

            const img = images[frameIndex];
            if (!img) return;

            // Canvas sizing handles high DPI (Retina)
            const dpr = window.devicePixelRatio || 1;
            const rect = canvas.getBoundingClientRect();

            // Ensure internal canvas size matches display size * pixel ratio
            if (canvas.width !== rect.width * dpr || canvas.height !== rect.height * dpr) {
                canvas.width = rect.width * dpr;
                canvas.height = rect.height * dpr;
                // Reset transform since we resized
                ctx.scale(dpr, dpr);
            }

            // We scaled context, so drawing operations use logical CSS pixels
            const width = rect.width;
            const height = rect.height;

            ctx.clearRect(0, 0, width, height);

            // Object-cover logic
            const imgRatio = img.width / img.height;
            const canvasRatio = width / height;

            let drawWidth, drawHeight, offsetX, offsetY;

            if (canvasRatio > imgRatio) {
                drawWidth = width;
                drawHeight = width / imgRatio;
                offsetX = 0;
                offsetY = (height - drawHeight) / 2;
            } else {
                drawWidth = height * imgRatio;
                drawHeight = height;
                offsetX = (width - drawWidth) / 2;
                offsetY = 0;
            }

            ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);

            animationFrameId = requestAnimationFrame(render);
        };

        render();

        // Re-render on scroll change is handled by the loop reading the value
        // But strictly, we could just subscribe to change. 
        // rAF loop is safer for smooth resizing and continuous updates.

        return () => cancelAnimationFrame(animationFrameId);
    }, [images, scrollYProgress, isLoading]); // height/width changes handled in loop checks

    return (
        <div ref={containerRef} className="relative h-[400vh]">
            <div className="sticky top-0 left-0 w-full h-screen overflow-hidden bg-black">
                {isLoading && (
                    <div className="absolute inset-0 flex items-center justify-center z-20 bg-black">
                        <div className="text-center">
                            <div className="w-16 h-16 border-4 border-primary/30 border-t-primary rounded-full animate-spin mb-4 mx-auto" />
                            <p className="text-white text-lg font-grotesk tracking-wide">
                                Loading Experience {loadingProgress}%
                            </p>
                        </div>
                    </div>
                )}

                <canvas
                    ref={canvasRef}
                    className={`w-full h-full object-cover transition-opacity duration-1000 ${isLoading ? 'opacity-0' : 'opacity-100'}`}
                />

                {/* Gradient overlay for text readability */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80 pointer-events-none" />
            </div>
        </div>
    );
}
