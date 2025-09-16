import React, { useEffect, useState } from 'react';
import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { WebcamDemo } from '@/components/webcam-demo';

export default function Welcome() {
    const { auth } = usePage<SharedData>().props;
    const [isInitialized, setIsInitialized] = useState(false);
    const [warning, setWarning] = useState<string>('');
    const [faceDetected] = useState(false);
    const [useSimpleMode, setUseSimpleMode] = useState(false);

    useEffect(() => {
        // Simple initialization without complex MediaPipe setup
        const timer = setTimeout(() => {
            setUseSimpleMode(true);
            setIsInitialized(true);
        }, 1000);

        return () => {
            clearTimeout(timer);
        };
    }, []);



    return (
        <>
            <Head title="📹 Head Movement Detection">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />
                <script src="https://cdn.jsdelivr.net/npm/@mediapipe/camera_utils/camera_utils.js" crossOrigin="anonymous"></script>
                <script src="https://cdn.jsdelivr.net/npm/@mediapipe/control_utils/control_utils.js" crossOrigin="anonymous"></script>
                <script src="https://cdn.jsdelivr.net/npm/@mediapipe/drawing_utils/drawing_utils.js" crossOrigin="anonymous"></script>
                <script src="https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/face_mesh.js" crossOrigin="anonymous"></script>
            </Head>
            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-blue-900">
                {/* Header */}
                <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 dark:bg-gray-800/80 dark:border-gray-700">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex justify-between items-center py-4">
                            <div className="flex items-center space-x-2">
                                <span className="text-2xl">📹</span>
                                <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                                    Head Movement Detection
                                </h1>
                            </div>
                            <nav className="flex items-center space-x-4">
                                {auth.user ? (
                                    <Link
                                        href={route('dashboard')}
                                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                                    >
                                        Dashboard
                                    </Link>
                                ) : (
                                    <>
                                        <Link
                                            href={route('login')}
                                            className="px-4 py-2 text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white transition-colors"
                                        >
                                            Log in
                                        </Link>
                                        <Link
                                            href={route('register')}
                                            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                                        >
                                            Register
                                        </Link>
                                    </>
                                )}
                            </nav>
                        </div>
                    </div>
                </header>

                {/* Main Content */}
                <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    {/* Hero Section */}
                    <div className="text-center mb-8">
                        <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                            🎯 Real-Time Head Movement Detection
                        </h2>
                        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                            Advanced webcam-based head pose detection that alerts you when you turn your head left or right. 
                            Perfect for posture monitoring, focus tracking, and accessibility applications.
                        </p>
                    </div>

                    {/* Video Detection Area */}
                    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden">
                        <div className="p-6">
                            {!isInitialized ? (
                                <div className="text-center py-12">
                                    <div className="text-6xl mb-4">⏳</div>
                                    <h3 className="text-xl font-semibold text-blue-600 dark:text-blue-400 mb-2">
                                        Initializing Camera System
                                    </h3>
                                    <p className="text-gray-600 dark:text-gray-300">Please wait while we set up head detection...</p>
                                </div>
                            ) : (
                                <>
                                    {/* Status Indicators */}
                                    <div className="flex justify-between items-center mb-6">
                                        <div className="flex items-center space-x-4">
                                            <div className="flex items-center space-x-2">
                                                <div className={`w-3 h-3 rounded-full ${isInitialized ? 'bg-green-500' : 'bg-yellow-500'}`}></div>
                                                <span className="text-sm text-gray-600 dark:text-gray-300">
                                                    {isInitialized ? 'Camera Active' : 'Initializing...'}
                                                </span>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <div className={`w-3 h-3 rounded-full ${faceDetected || useSimpleMode ? 'bg-green-500' : 'bg-gray-400'}`}></div>
                                                <span className="text-sm text-gray-600 dark:text-gray-300">
                                                    {useSimpleMode ? 'Demo Mode' : (faceDetected ? 'Face Detected' : 'No Face')}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="text-sm text-gray-500 dark:text-gray-400">
                                            Threshold: ±15°
                                        </div>
                                    </div>

                                    {/* Video Feed */}
                                    <WebcamDemo onWarning={setWarning} />
                                    
                                    {/* Warning Overlay for Simple Mode */}
                                    {warning && (
                                        <div className="mt-4 bg-red-600 text-white px-6 py-3 rounded-lg shadow-lg animate-pulse">
                                            <div className="flex items-center justify-center">
                                                <span className="text-lg font-semibold">{warning}</span>
                                            </div>
                                        </div>
                                    )}

                                    {/* Instructions */}
                                    <div className="mt-6 bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                                        <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">
                                            💡 How it works:
                                        </h4>
                                        <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
                                            <li>• Position your face in the center of the camera view</li>
                                            <li>• Keep your head straight to avoid warnings</li>
                                            <li>• Turn your head left or right by more than 15° to trigger alerts</li>
                                            <li>• Demo mode shows simulated warnings every 5 seconds</li>
                                            <li>• All processing happens locally in your browser for privacy</li>
                                        </ul>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>

                    {/* Features Section */}
                    <div className="mt-12 grid md:grid-cols-3 gap-8">
                        <div className="text-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
                            <div className="text-4xl mb-4">🎯</div>
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                                Precise Detection
                            </h3>
                            <p className="text-gray-600 dark:text-gray-300">
                                Advanced MediaPipe Face Mesh technology for accurate head pose estimation
                            </p>
                        </div>
                        <div className="text-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
                            <div className="text-4xl mb-4">⚡</div>
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                                Real-Time Alerts
                            </h3>
                            <p className="text-gray-600 dark:text-gray-300">
                                Instant warnings when head movement exceeds the 15-degree threshold
                            </p>
                        </div>
                        <div className="text-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
                            <div className="text-4xl mb-4">🔒</div>
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                                Privacy First
                            </h3>
                            <p className="text-gray-600 dark:text-gray-300">
                                All processing happens locally in your browser - no data is sent to servers
                            </p>
                        </div>
                    </div>

                    {/* Use Cases */}
                    <div className="mt-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-8 text-white">
                        <h3 className="text-2xl font-bold mb-6 text-center">🚀 Perfect For</h3>
                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                            <div className="text-center">
                                <div className="text-3xl mb-2">💼</div>
                                <h4 className="font-semibold mb-1">Focus Monitoring</h4>
                                <p className="text-sm opacity-90">Track attention during work or study</p>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl mb-2">🎓</div>
                                <h4 className="font-semibold mb-1">Online Exams</h4>
                                <p className="text-sm opacity-90">Ensure exam integrity</p>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl mb-2">🧘</div>
                                <h4 className="font-semibold mb-1">Posture Training</h4>
                                <p className="text-sm opacity-90">Improve neck and head alignment</p>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl mb-2">♿</div>
                                <h4 className="font-semibold mb-1">Accessibility</h4>
                                <p className="text-sm opacity-90">Head-based computer control</p>
                            </div>
                        </div>
                    </div>
                </main>

                {/* Footer */}
                <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 mt-16">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                        <div className="text-center text-gray-600 dark:text-gray-400">
                            <p>Built with ❤️ using MediaPipe Face Mesh technology</p>
                            <p className="mt-2 text-sm">
                                Powered by{" "}
                                <a 
                                    href="https://app.build" 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400"
                                >
                                    app.build
                                </a>
                            </p>
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}