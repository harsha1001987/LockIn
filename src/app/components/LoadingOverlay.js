"use client";

import { useState, useEffect } from "react";

export default function LoadingOverlay({ isVisible }) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isFadingOut, setIsFadingOut] = useState(false);

    // Order: INR -> USD -> EUR -> GBP
    const images = ['/India.png', '/Dollar.png', '/Euro.png', '/Pound.png'];

    useEffect(() => {
        if (!isVisible) {
            setCurrentIndex(0);
            setIsFadingOut(false);
            return;
        }

        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % images.length);
        }, 200);

        const fadeOutTimeout = setTimeout(() => {
            setIsFadingOut(true);
        }, 2800);

        return () => {
            clearInterval(interval);
            clearTimeout(fadeOutTimeout);
        };
    }, [isVisible]);

    if (!isVisible) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center backdrop-blur-md bg-black/15">
            <div
                className={`relative w-[15vw] md:w-[12vw] max-w-[120px] min-w-[80px] flex items-center justify-center transition-opacity duration-200 ease-in-out ${isFadingOut ? 'opacity-0' : 'opacity-100'}`}
            >
                <img
                    src={images[currentIndex]}
                    alt="Loading..."
                    className="w-full h-auto object-contain saturate-[0.8]"
                />
            </div>
        </div>
    );
}
