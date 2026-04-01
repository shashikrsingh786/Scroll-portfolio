import { useState, useEffect } from 'react';

export function useImageSequence(frameCount: number) {
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [loadingProgress, setLoadingProgress] = useState(0);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        let loadedCount = 0;
        const imgArray: HTMLImageElement[] = [];

        const loadImages = async () => {
            const promises = [];

            for (let i = 1; i <= frameCount; i++) {
                const promise = new Promise<void>((resolve) => {
                    const img = new Image();
                    const frameNumber = i.toString().padStart(3, '0');
                    // img.src = `/images/exp/ezgif-frame-${frameNumber}.jpg`;
                    img.src = `/images/sequence/ezgif-frame-${frameNumber}.jpg`;
                    // img.src = `/images/output/upscaled_ezgif-frame-${frameNumber}.jpg`;

                    img.onload = () => {
                        loadedCount++;
                        setLoadingProgress(Math.round((loadedCount / frameCount) * 100));
                        resolve();
                    };

                    img.onerror = () => {
                        console.error(`Failed to load frame ${i}`);
                        loadedCount++; // Still count as processed to avoid hanging
                        setLoadingProgress(Math.round((loadedCount / frameCount) * 100));
                        resolve();
                    };

                    imgArray[i - 1] = img;
                });
                promises.push(promise);
            }

            await Promise.all(promises);
            setImages(imgArray);
            setIsLoading(false);
        };

        loadImages();
    }, [frameCount]);

    return { images, loadingProgress, isLoading };
}
