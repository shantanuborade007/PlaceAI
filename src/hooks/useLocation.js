import { useState } from 'react';
import { LocationService } from '../services/locationService';

export const useLocation = () => {
    const [location, setLocation] = useState('');
    const [locationDetails, setLocationDetails] = useState(null);
    const [isDetecting, setIsDetecting] = useState(false);
    const [detectionError, setDetectionError] = useState(null);

    const detectLocation = async (useSmartDetection = false) => {
        setIsDetecting(true);
        setDetectionError(null);

        try {
            let detectedLocation;

            if (useSmartDetection) {
                // Use smart detection (browser geo with IP fallback)
                detectedLocation = await LocationService.smartDetectLocation();
            } else {
                // Use browser geolocation only
                detectedLocation = await LocationService.detectLocation();
            }

            setLocation(detectedLocation);
            return detectedLocation;
        } catch (error) {
            setDetectionError(error.message);
            return null;
        } finally {
            setIsDetecting(false);
        }
    };

    const detectLocationWithDetails = async () => {
        setIsDetecting(true);
        setDetectionError(null);

        try {
            const details = await LocationService.detectLocationWithDetails();

            if (details) {
                setLocation(details.formatted);
                setLocationDetails(details);
                return details;
            }

            return null;
        } catch (error) {
            setDetectionError(error.message);
            return null;
        } finally {
            setIsDetecting(false);
        }
    };

    const updateLocation = (newLocation) => {
        setLocation(newLocation);
        setDetectionError(null);
    };

    const clearError = () => {
        setDetectionError(null);
    };

    return {
        location,
        locationDetails,
        isDetecting,
        detectionError,
        detectLocation,
        detectLocationWithDetails,
        updateLocation,
        clearError
    };
};