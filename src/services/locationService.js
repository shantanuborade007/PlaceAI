export class LocationService {
    /**
     * Get user's location using browser's Geolocation API
     * Returns coordinates that can be reverse geocoded
     */
    static async getBrowserLocation() {
        return new Promise((resolve, reject) => {
            if (!navigator.geolocation) {
                reject(new Error('Geolocation is not supported by your browser'));
                return;
            }

            navigator.geolocation.getCurrentPosition(
                (position) => {
                    resolve({
                        latitude: position.coords.latitude,
                        longitude: position.coords.longitude,
                        accuracy: position.coords.accuracy
                    });
                },
                (error) => {
                    let errorMessage = 'Unable to retrieve your location';

                    switch (error.code) {
                        case error.PERMISSION_DENIED:
                            errorMessage = 'Location permission denied. Please enable location access in your browser.';
                            break;
                        case error.POSITION_UNAVAILABLE:
                            errorMessage = 'Location information is unavailable.';
                            break;
                        case error.TIMEOUT:
                            errorMessage = 'Location request timed out.';
                            break;
                    }

                    reject(new Error(errorMessage));
                },
                {
                    enableHighAccuracy: true,
                    timeout: 10000,
                    maximumAge: 0
                }
            );
        });
    }

    /**
     * Reverse geocode coordinates to get location name
     * Using OpenStreetMap Nominatim (free, no API key needed)
     */
    static async reverseGeocode(latitude, longitude) {
        try {
            const response = await fetch(
                `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=10&addressdetails=1`,
                {
                    headers: {
                        'User-Agent': 'LocationChatApp/1.0'
                    }
                }
            );

            if (!response.ok) {
                throw new Error('Failed to get location name');
            }

            const data = await response.json();

            // Extract city and country
            const city = data.address.city ||
                data.address.town ||
                data.address.village ||
                data.address.municipality ||
                data.address.county ||
                'Unknown City';

            const country = data.address.country || 'Unknown Country';

            return {
                city,
                state: data.address.state,
                country,
                countryCode: data.address.country_code,
                latitude,
                longitude,
                formatted: `${city}, ${country}`,
                fullAddress: data.display_name
            };
        } catch (error) {
            console.error('Reverse geocoding error:', error);
            throw new Error('Failed to determine location name from coordinates');
        }
    }

    /**
     * Main method: Get browser location and convert to readable format
     */
    static async detectLocation() {
        try {
            // Step 1: Get coordinates from browser
            const coords = await this.getBrowserLocation();

            // Step 2: Convert coordinates to location name
            const locationData = await this.reverseGeocode(coords.latitude, coords.longitude);

            return locationData.formatted;
        } catch (error) {
            console.error('Location detection error:', error);
            throw error;
        }
    }

    /**
     * Get detailed location information
     */
    static async detectLocationWithDetails() {
        try {
            const coords = await this.getBrowserLocation();
            const locationData = await this.reverseGeocode(coords.latitude, coords.longitude);

            return {
                ...locationData,
                accuracy: coords.accuracy
            };
        } catch (error) {
            console.error('Location detection error:', error);
            return null;
        }
    }

    /**
     * Fallback: Use IP-based location if geolocation fails
     */
    static async detectLocationViaIP() {
        try {
            const response = await fetch('https://ipapi.co/json/');

            if (!response.ok) {
                throw new Error('Failed to detect location via IP');
            }

            const data = await response.json();

            return {
                city: data.city,
                state: data.region,
                country: data.country_name,
                countryCode: data.country_code,
                latitude: data.latitude,
                longitude: data.longitude,
                formatted: `${data.city}, ${data.country_name}`
            };
        } catch (error) {
            console.error('IP location detection error:', error);
            throw new Error('Unable to detect location');
        }
    }

    /**
     * Smart detection: Try browser geolocation first, fallback to IP
     */
    static async smartDetectLocation() {
        try {
            // Try browser geolocation first (more accurate)
            return await this.detectLocation();
        } catch (geoError) {
            console.warn('Browser geolocation failed, trying IP fallback:', geoError.message);

            try {
                // Fallback to IP-based location
                const ipLocation = await this.detectLocationViaIP();
                return ipLocation.formatted;
            } catch (ipError) {
                console.error('IP location also failed:', ipError);
                throw new Error('Unable to detect your location. Please enter it manually.');
            }
        }
    }
}