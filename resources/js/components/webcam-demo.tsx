import React, { useRef, useEffect, useState } from 'react';

interface WebcamDemoProps {
    onWarning: (message: string) => void;
}

export function WebcamDemo({ onWarning }: WebcamDemoProps) {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [isActive, setIsActive] = useState(false);
    const [error, setError] = useState<string>('');

    useEffect(() => {
        let stream: MediaStream | null = null;
        let interval: NodeJS.Timeout | null = null;

        const initializeCamera = async () => {
            try {
                stream = await navigator.mediaDevices.getUserMedia({ 
                    video: { 
                        width: 640, 
                        height: 480,
                        facingMode: 'user'
                    } 
                });
                
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                    await videoRef.current.play();
                    setIsActive(true);
                    
                    // Demo warning every 5 seconds
                    interval = setInterval(() => {
                        const directions = ['left', 'right'];
                        const randomDirection = directions[Math.floor(Math.random() * directions.length)];
                        onWarning(`⚠️ Demo: You are turning your head to the ${randomDirection}!`);
                    }, 5000);
                }
            } catch (error) {
                console.error('Camera access error:', error);
                setError('Unable to access camera. Please allow camera permissions.');
            }
        };

        initializeCamera();

        return () => {
            if (stream) {
                stream.getTracks().forEach(track => track.stop());
            }
            if (interval) {
                clearInterval(interval);
            }
        };
    }, [onWarning]);

    if (error) {
        return (
            <div className="text-center py-12">
                <div className="text-6xl mb-4">🚫</div>
                <h3 className="text-xl font-semibold text-red-600 dark:text-red-400 mb-2">
                    Camera Access Required
                </h3>
                <p className="text-gray-600 dark:text-gray-300">{error}</p>
            </div>
        );
    }

    return (
        <div className="relative bg-black rounded-lg overflow-hidden aspect-video">
            <video
                ref={videoRef}
                className="w-full h-full object-cover transform scale-x-[-1]"
                playsInline
                muted
                autoPlay
            />
            
            {isActive && (
                <div className="absolute bottom-4 left-4 bg-black/70 text-white px-4 py-2 rounded-lg">
                    <div className="text-sm">
                        <div className="text-yellow-400">📹 Demo Mode</div>
                        <div className="text-xs mt-1">Basic camera feed active</div>
                    </div>
                </div>
            )}
        </div>
    );
}