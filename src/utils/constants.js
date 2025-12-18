export const GEMINI_CONFIG = {
    MODEL: 'gemini-2.5-flash',
    API_KEY: import.meta.env.VITE_GEMINI_API_KEY
};

export const MESSAGE_ROLES = {
    USER: 'user',
    ASSISTANT: 'assistant',
    SYSTEM: 'system',
    ERROR: 'error'
};

export const EXAMPLE_LOCATIONS = [
    'Mumbai, India',
    'New York, USA',
    'London, UK',
    'Tokyo, Japan'
];

export const LOCATION_API = {
    IP_API_URL: 'https://ipapi.co/json/'
};