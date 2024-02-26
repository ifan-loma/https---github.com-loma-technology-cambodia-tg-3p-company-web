import UAParser from 'ua-parser-js';

export default function useDeviceInfo() {
    const parser = new UAParser();
    const result = parser.getResult();
    return result;
}
