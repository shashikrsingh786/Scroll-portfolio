import { useState, useEffect } from 'react';

export function useVideoScroll(videos: { src: string; scrollRange: number[] }[]) {
    const [currentVideoIndex] = useState(0);
    const [loading, setLoading] = useState(true);

    // This is a simplified hook shell. The main logic resides in VideoHero for direct scroll control
    // But we can add preloading utility here

    useEffect(() => {
        let mounted = true;
        const loadVideos = async () => {
            const promises = videos.map(video => {
                return new Promise((resolve) => {
                    const v = document.createElement('video');
                    v.src = video.src;
                    v.preload = 'metadata';
                    v.onloadedmetadata = () => resolve(true);
                    v.onerror = () => resolve(false); // resolve false on error to not block
                });
            });

            await Promise.all(promises);
            if (mounted) setLoading(false);
        };

        loadVideos();
        return () => { mounted = false; };
    }, [videos]);

    return { loading, currentVideoIndex };
}
