import React, { useState, useEffect } from 'react';
import { ChatContainer } from './components/Chat/ChatContainer';
import { LocationModal } from './components/Location/LocationModal';
import { LocationBar } from './components/Location/LocationBar';
import { useChat } from './hooks/useChat';
import { useLocation } from './hooks/useLocation';

export default function App() {
    const [showLocationModal, setShowLocationModal] = useState(true);

    const {
        messages,
        isLoading,
        sendMessage,
        addSystemMessage,
        messagesEndRef
    } = useChat();

    const {
        location,
        isDetecting,
        detectionError,
        detectLocation,
        updateLocation
    } = useLocation();

    // Auto-detect location on mount using smart detection
    useEffect(() => {
        handleAutoDetect();
    }, []);

    const handleAutoDetect = async () => {
        // Use smart detection (tries browser geolocation, falls back to IP)
        const detectedLocation = await detectLocation(true);

        if (detectedLocation) {
            handleSetLocation(detectedLocation, true);
        }
    };

    const handleSetLocation = (newLocation, isAutoDetected = false) => {
        updateLocation(newLocation);
        setShowLocationModal(false);

        const message = isAutoDetected
            ? `📍 Location detected: ${newLocation}. All responses will be tailored to your location.`
            : `📍 Location set to: ${newLocation}. All responses will now be tailored to this location.`;

        addSystemMessage(message);
    };

    const handleSendMessage = async (input) => {
        await sendMessage(input, location);
    };

    return (
        <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-4">
            <div className="w-full max-w-5xl relative">
                <LocationBar
                    location={location}
                    onChangeLocation={() => setShowLocationModal(true)}
                />

                <ChatContainer
                    messages={messages}
                    isLoading={isLoading}
                    location={location}
                    messagesEndRef={messagesEndRef}
                    onSend={handleSendMessage}
                />
            </div>

            <LocationModal
                isOpen={showLocationModal}
                currentLocation={location}
                onSetLocation={handleSetLocation}
                onClose={() => location && setShowLocationModal(false)}
                onAutoDetect={handleAutoDetect}
                isDetecting={isDetecting}
                detectionError={detectionError}
            />
        </div>
    );
}