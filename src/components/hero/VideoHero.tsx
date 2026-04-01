import { useRef, useEffect, useState } from 'react';
import { useScroll } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger. IMPORTANT: This must be done inside a component or init function in some setups
// but usually safe at top level if simple.
gsap.registerPlugin(ScrollTrigger);

interface VideoClip {
    src: string;
    scrollRange: [number, number]; // [0.0, 0.2] = 0-20% scroll
}

export default function VideoHero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
    const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
    const [videosLoaded, setVideosLoaded] = useState(false);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const videos: VideoClip[] = [
        { src: "/videos/hero-intro.mp4", scrollRange: [0, 0.2] },
        { src: "/videos/hero-thinking.mp4", scrollRange: [0.2, 0.4] },
        { src: "/videos/hero-coding.mp4", scrollRange: [0.4, 0.6] },
        { src: "/videos/hero-presenting.mp4", scrollRange: [0.6, 0.8] },
        { src: "/videos/hero-outro.mp4", scrollRange: [0.8, 1] }
    ];

    // Preload videos
    useEffect(() => {
        const loadVideos = async () => {
            const promises = videoRefs.current.map(video => {
                return new Promise((resolve) => {
                    if (video && video.readyState >= 1) {
                        resolve(true);
                    } else if (video) {
                        video.onloadedmetadata = () => resolve(true);
                        video.onerror = () => resolve(false);
                        // video.load(); // Intentionally let the browser manage resource loading via preload attribute
                    } else {
                        resolve(true);
                    }
                });
            });

            await Promise.all(promises);
            setVideosLoaded(true);
        };

        // Tiny timeout to ensure refs are populated
        setTimeout(loadVideos, 100);
    }, []);

    // Sync video with scroll
    useEffect(() => {
        const unsubscribe = scrollYProgress.on('change', (latest) => {
            // Find which video should be playing
            const activeVideoIndex = videos.findIndex(
                (video) => latest >= video.scrollRange[0] && latest <= video.scrollRange[1]
            );

            if (activeVideoIndex !== -1 && activeVideoIndex !== currentVideoIndex) {
                setCurrentVideoIndex(activeVideoIndex);
            }

            // Calculate progress within current video
            // Default to first video if index not found (e.g. at very start)
            const currentIndex = activeVideoIndex === -1 ? 0 : activeVideoIndex;
            const currentVideo = videos[currentIndex];
            const [start, end] = currentVideo.scrollRange;

            // Normalized progress 0 to 1 for the current clip
            // Protect against division by zero
            const duration = end - start;
            const videoProgress = duration === 0 ? 0 : (latest - start) / duration;

            // Sync video playback
            const video = videoRefs.current[currentIndex];
            if (video && video.duration) {
                const targetTime = Math.min(Math.max(videoProgress * video.duration, 0), video.duration);

                // Only update if difference is significant to avoid jitter
                if (Math.abs(video.currentTime - targetTime) > 0.05) {
                    video.currentTime = targetTime;
                }
            }
        });

        return () => unsubscribe();
    }, [scrollYProgress, currentVideoIndex]);

    return (
        <div ref={containerRef} className="relative h-[400vh]">
            {/* Sticky video container */}
            <div className="sticky top-0 left-0 w-full h-screen overflow-hidden bg-black">
                {!videosLoaded && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black z-20">
                        <div className="text-center">
                            <div className="w-16 h-16 border-4 border-primary/30 border-t-primary rounded-full animate-spin mb-4 mx-auto" />
                            <p className="text-white text-lg font-grotesk tracking-wide">Loading Experience...</p>
                        </div>
                    </div>
                )}

                {/* Video layers */}
                <div className="relative w-full h-full">
                    {videos.map((video, index) => (
                        <video
                            key={video.src}
                            ref={(el) => {
                                videoRefs.current[index] = el;
                            }}
                            src={video.src}
                            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${index === currentVideoIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
                                }`}
                            muted
                            playsInline
                            preload="auto"
                        />
                    ))}

                    {/* Gradient overlay for readability */}
                    <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80 z-10 pointer-events-none" />
                </div>
            </div>
        </div>
    );
}
