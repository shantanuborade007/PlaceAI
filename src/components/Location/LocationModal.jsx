import React, { useState, useEffect } from 'react';
import { MapPin, Loader2, Navigation, MapPinned, AlertCircle } from 'lucide-react';
import { EXAMPLE_LOCATIONS } from '../../utils/constants';

export const LocationModal = ({
                                  isOpen,
                                  currentLocation,
                                  onSetLocation,
                                  onClose,
                                  onAutoDetect,
                                  isDetecting,
                                  detectionError
                              }) => {
    const [tempLocation, setTempLocation] = useState(currentLocation || '');
    const [showPermissionHelp, setShowPermissionHelp] = useState(false);

    useEffect(() => {
        if (currentLocation) {
            setTempLocation(currentLocation);
        }
    }, [currentLocation]);

    useEffect(() => {
        if (detectionError && detectionError.includes('permission')) {
            setShowPermissionHelp(true);
        }
    }, [detectionError]);

    if (!isOpen) return null;

    const handleSubmit = () => {
        if (tempLocation.trim()) {
            onSetLocation(tempLocation.trim());
        }
    };

    const handleAutoDetect = () => {
        setShowPermissionHelp(false);
        onAutoDetect();
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleSubmit();
        }
    };

    return (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-8 max-w-md w-full shadow-2xl">
                <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-emerald-500/10 rounded-lg">
                        <MapPin className="w-7 h-7 text-emerald-400" />
                    </div>
                    <h2 className="text-2xl font-semibold text-zinc-100">Set Location</h2>
                </div>

                <p className="text-zinc-400 mb-6 text-sm leading-relaxed">
                    Allow location access for accurate detection, or enter your location manually.
                </p>

                {/* Auto-detect Button */}
                <button
                    onClick={handleAutoDetect}
                    disabled={isDetecting}
                    className="w-full bg-emerald-600/20 border border-emerald-500/30 text-emerald-400 py-3 rounded-lg hover:bg-emerald-600/30 disabled:bg-zinc-800 disabled:cursor-not-allowed transition-colors font-medium mb-4 flex items-center justify-center gap-2"
                >
                    {isDetecting ? (
                        <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Detecting Location...
                        </>
                    ) : (
                        <>
                            <Navigation className="w-4 h-4" />
                            Detect My Location
                        </>
                    )}
                </button>

                {/* Permission Help */}
                {showPermissionHelp && (
                    <div className="bg-amber-950/30 border border-amber-500/30 rounded-lg p-4 mb-4">
                        <div className="flex items-start gap-3">
                            <AlertCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                            <div>
                                <p className="text-xs text-amber-400 font-semibold mb-2">
                                    How to enable location access:
                                </p>
                                <ul className="text-xs text-amber-300 space-y-1 list-disc list-inside">
                                    <li>Click the lock icon in your browser's address bar</li>
                                    <li>Find "Location" permissions</li>
                                    <li>Set to "Allow"</li>
                                    <li>Refresh the page and try again</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                )}

                {/* Error Display */}
                {detectionError && !showPermissionHelp && (
                    <div className="bg-red-950/50 border border-red-500/30 rounded-lg p-3 mb-4 flex items-start gap-2">
                        <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                        <p className="text-xs text-red-400">{detectionError}</p>
                    </div>
                )}

                <div className="relative mb-4">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-zinc-700"></div>
                    </div>
                    <div className="relative flex justify-center text-xs">
                        <span className="bg-zinc-900 px-2 text-zinc-500">OR ENTER MANUALLY</span>
                    </div>
                </div>

                <input
                    type="text"
                    value={tempLocation}
                    onChange={(e) => setTempLocation(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="e.g., Pune, India"
                    className="w-full p-4 bg-zinc-800 border border-zinc-700 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent mb-4 text-zinc-100 placeholder-zinc-500"
                />

                <div className="bg-zinc-800/50 border border-zinc-700 rounded-lg p-4 mb-6">
                    <p className="text-xs text-zinc-400 leading-relaxed">
                        <span className="text-emerald-400 font-semibold">Examples:</span>
                        <br />
                        {EXAMPLE_LOCATIONS.map((loc, idx) => (
                            <React.Fragment key={idx}>
                                • {loc}
                                <br />
                            </React.Fragment>
                        ))}
                    </p>
                </div>

                <button
                    onClick={handleSubmit}
                    disabled={!tempLocation.trim()}
                    className="w-full bg-emerald-600 text-white py-3 rounded-lg hover:bg-emerald-500 disabled:bg-zinc-700 disabled:cursor-not-allowed transition-colors font-medium shadow-lg shadow-emerald-900/30"
                >
                    Confirm Location
                </button>

                {currentLocation && (
                    <button
                        onClick={onClose}
                        className="w-full mt-3 text-zinc-500 hover:text-zinc-300 py-2 text-sm transition-colors"
                    >
                        Cancel
                    </button>
                )}
            </div>
        </div>
    );
};