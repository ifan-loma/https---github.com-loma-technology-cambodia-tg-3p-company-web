import FingerprintJS from '@fingerprintjs/fingerprintjs';

export default async function useDevice() {
    try {
        const fp = await FingerprintJS.load();
        const result = await fp.get();
        return result.visitorId;
    } catch (error) {
        console.error('Error getting device ID:', error);
        return null;
        throw error;
    }
}
