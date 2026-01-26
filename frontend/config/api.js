// API Configuration
// When accessing from another device on the network, use your local IP
// When accessing locally, use localhost

const getApiUrl = () => {
    if (process.env.NEXT_PUBLIC_API_URL) {
        return process.env.NEXT_PUBLIC_API_URL;
    }

    // Check if we're in browser environment
    if (typeof window !== 'undefined') {
        if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
            return 'http://localhost:8000';
        }
    }

    return 'http://127.0.0.1:8000';
};

export const API_URL = getApiUrl();
