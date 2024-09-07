import JSEncrypt from 'jsencrypt';

import { PublicKey } from '@/constant';

const CHUNK_SIZE = 190; // 调整此值以适应你的 RSA 密钥大小

function encryptWithRSA(data: string, publicKey: string): string {
    const encrypt = new JSEncrypt();
    encrypt.setPublicKey(publicKey);
    return encrypt.encrypt(data) || '';
}

export function encryptLargeData(data: string): string {
    const encryptedChunks: string[] = [];

    for (let i = 0; i < data.length; i += CHUNK_SIZE) {
        const chunk = data.slice(i, i + CHUNK_SIZE);
        const encryptedChunk = encryptWithRSA(chunk, PublicKey);
        if (encryptedChunk) {
            encryptedChunks.push(encryptedChunk);
        } else {
            throw new Error(`Failed to encrypt chunk starting at index ${i}`);
        }
    }

    return encryptedChunks.join(',');
}
