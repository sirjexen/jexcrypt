/**
 * JexCrypt Algorithm - Custom Multi-Layer Encryption
 * Created by Jexen
 * 
 * Features:
 * - Multi-round substitution cipher
 * - XOR operations with key-derived bytes
 * - Block transposition
 * - Salt-based protection against rainbow tables
 */

// Custom S-Box for substitution
const S_BOX: number[] = [
    0x63, 0x7c, 0x77, 0x7b, 0xf2, 0x6b, 0x6f, 0xc5, 0x30, 0x01, 0x67, 0x2b, 0xfe, 0xd7, 0xab, 0x76,
    0xca, 0x82, 0xc9, 0x7d, 0xfa, 0x59, 0x47, 0xf0, 0xad, 0xd4, 0xa2, 0xaf, 0x9c, 0xa4, 0x72, 0xc0,
    0xb7, 0xfd, 0x93, 0x26, 0x36, 0x3f, 0xf7, 0xcc, 0x34, 0xa5, 0xe5, 0xf1, 0x71, 0xd8, 0x31, 0x15,
    0x04, 0xc7, 0x23, 0xc3, 0x18, 0x96, 0x05, 0x9a, 0x07, 0x12, 0x80, 0xe2, 0xeb, 0x27, 0xb2, 0x75,
    0x09, 0x83, 0x2c, 0x1a, 0x1b, 0x6e, 0x5a, 0xa0, 0x52, 0x3b, 0xd6, 0xb3, 0x29, 0xe3, 0x2f, 0x84,
    0x53, 0xd1, 0x00, 0xed, 0x20, 0xfc, 0xb1, 0x5b, 0x6a, 0xcb, 0xbe, 0x39, 0x4a, 0x4c, 0x58, 0xcf,
    0xd0, 0xef, 0xaa, 0xfb, 0x43, 0x4d, 0x33, 0x85, 0x45, 0xf9, 0x02, 0x7f, 0x50, 0x3c, 0x9f, 0xa8,
    0x51, 0xa3, 0x40, 0x8f, 0x92, 0x9d, 0x38, 0xf5, 0xbc, 0xb6, 0xda, 0x21, 0x10, 0xff, 0xf3, 0xd2,
    0xcd, 0x0c, 0x13, 0xec, 0x5f, 0x97, 0x44, 0x17, 0xc4, 0xa7, 0x7e, 0x3d, 0x64, 0x5d, 0x19, 0x73,
    0x60, 0x81, 0x4f, 0xdc, 0x22, 0x2a, 0x90, 0x88, 0x46, 0xee, 0xb8, 0x14, 0xde, 0x5e, 0x0b, 0xdb,
    0xe0, 0x32, 0x3a, 0x0a, 0x49, 0x06, 0x24, 0x5c, 0xc2, 0xd3, 0xac, 0x62, 0x91, 0x95, 0xe4, 0x79,
    0xe7, 0xc8, 0x37, 0x6d, 0x8d, 0xd5, 0x4e, 0xa9, 0x6c, 0x56, 0xf4, 0xea, 0x65, 0x7a, 0xae, 0x08,
    0xba, 0x78, 0x25, 0x2e, 0x1c, 0xa6, 0xb4, 0xc6, 0xe8, 0xdd, 0x74, 0x1f, 0x4b, 0xbd, 0x8b, 0x8a,
    0x70, 0x3e, 0xb5, 0x66, 0x48, 0x03, 0xf6, 0x0e, 0x61, 0x35, 0x57, 0xb9, 0x86, 0xc1, 0x1d, 0x9e,
    0xe1, 0xf8, 0x98, 0x11, 0x69, 0xd9, 0x8e, 0x94, 0x9b, 0x1e, 0x87, 0xe9, 0xce, 0x55, 0x28, 0xdf,
    0x8c, 0xa1, 0x89, 0x0d, 0xbf, 0xe6, 0x42, 0x68, 0x41, 0x99, 0x2d, 0x0f, 0xb0, 0x54, 0xbb, 0x16
];

// Inverse S-Box for decryption
const INV_S_BOX: number[] = new Array(256);
S_BOX.forEach((val, idx) => { INV_S_BOX[val] = idx; });

/**
 * Generate key-derived bytes using simple key stretching
 */
function deriveKeyBytes(key: string, length: number): number[] {
    const keyBytes: number[] = [];
    const keyChars = key.split('').map(c => c.charCodeAt(0));

    for (let i = 0; i < length; i++) {
        const combined = keyChars[(i % keyChars.length)] ^ (i * 31 + 17);
        keyBytes.push(S_BOX[combined % 256]);
    }

    return keyBytes;
}

/**
 * Generate a random salt
 */
function generateSalt(): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let salt = '';
    for (let i = 0; i < 16; i++) {
        salt += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return salt;
}

/**
 * Substitute bytes using S-Box
 */
function substituteBytes(data: number[], inverse: boolean = false): number[] {
    const box = inverse ? INV_S_BOX : S_BOX;
    return data.map(byte => box[byte % 256]);
}

/**
 * XOR data with key bytes
 */
function xorWithKey(data: number[], keyBytes: number[]): number[] {
    return data.map((byte, i) => byte ^ keyBytes[i % keyBytes.length]);
}

/**
 * Transpose blocks (swap positions)
 */
function transposeBlocks(data: number[], blockSize: number = 4): number[] {
    const result = [...data];
    for (let i = 0; i < result.length - blockSize; i += blockSize) {
        // Swap first and last in each block
        const temp = result[i];
        result[i] = result[i + blockSize - 1];
        result[i + blockSize - 1] = temp;
    }
    return result;
}

/**
 * Rotate bits in each byte
 */
function rotateBits(data: number[], shift: number): number[] {
    return data.map(byte => {
        const s = shift % 8;
        return ((byte << s) | (byte >> (8 - s))) & 0xFF;
    });
}

/**
 * JexCrypt Encrypt
 */
export function jexcryptEncrypt(plaintext: string, key: string, rounds: number = 5): string {
    if (!plaintext || !key) return '';

    // Generate salt
    const salt = generateSalt();
    const saltedKey = salt + key;

    // Convert plaintext to bytes
    let data = plaintext.split('').map(c => c.charCodeAt(0));

    // Derive key bytes
    const keyBytes = deriveKeyBytes(saltedKey, data.length + 64);

    // Apply rounds
    for (let round = 0; round < rounds; round++) {
        data = substituteBytes(data);
        data = xorWithKey(data, keyBytes.slice(round * 8));
        data = transposeBlocks(data);
        data = rotateBits(data, round + 1);
    }

    // Convert to Base64
    const bytes = new Uint8Array(data);
    const binary = String.fromCharCode(...bytes);
    const cipher = btoa(binary);

    // Prepend salt (also encoded)
    const saltEncoded = btoa(salt);

    return `JXC:${rounds}:${saltEncoded}:${cipher}`;
}

/**
 * JexCrypt Decrypt
 */
export function jexcryptDecrypt(ciphertext: string, key: string): string {
    if (!ciphertext || !key) return '';

    try {
        // Parse format: JXC:rounds:salt:cipher
        const parts = ciphertext.split(':');
        if (parts.length !== 4 || parts[0] !== 'JXC') {
            throw new Error('Invalid JexCrypt format');
        }

        const rounds = parseInt(parts[1]);
        const salt = atob(parts[2]);
        const cipher = parts[3];
        const saltedKey = salt + key;

        // Decode from Base64
        const binary = atob(cipher);
        let data = binary.split('').map(c => c.charCodeAt(0));

        // Derive key bytes
        const keyBytes = deriveKeyBytes(saltedKey, data.length + 64);

        // Reverse rounds
        for (let round = rounds - 1; round >= 0; round--) {
            data = rotateBits(data, 8 - ((round + 1) % 8));
            data = transposeBlocks(data);
            data = xorWithKey(data, keyBytes.slice(round * 8));
            data = substituteBytes(data, true);
        }

        // Convert bytes to string
        return data.map(b => String.fromCharCode(b)).join('');
    } catch (error) {
        return `[Decryption Error: ${error instanceof Error ? error.message : 'Invalid data'}]`;
    }
}

/**
 * Hash functions using Web Crypto API
 */
export async function hashText(text: string, algorithm: 'MD5' | 'SHA-1' | 'SHA-256' | 'SHA-512'): Promise<string> {
    if (!text) return '';

    // MD5 is not supported by Web Crypto, use simple implementation
    if (algorithm === 'MD5') {
        return simpleMD5(text);
    }

    const encoder = new TextEncoder();
    const data = encoder.encode(text);
    const hashBuffer = await crypto.subtle.digest(algorithm, data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

/**
 * Simple MD5 implementation
 */
function simpleMD5(text: string): string {
    function rotateLeft(value: number, shift: number): number {
        return (value << shift) | (value >>> (32 - shift));
    }

    const bytes: number[] = [];
    for (let i = 0; i < text.length; i++) {
        bytes.push(text.charCodeAt(i));
    }

    bytes.push(0x80);
    while (bytes.length % 64 !== 56) {
        bytes.push(0);
    }

    const bitLength = text.length * 8;
    for (let i = 0; i < 8; i++) {
        bytes.push((bitLength >>> (i * 8)) & 0xFF);
    }

    let a = 0x67452301;
    let b = 0xEFCDAB89;
    let c = 0x98BADCFE;
    let d = 0x10325476;

    const K = [
        0xd76aa478, 0xe8c7b756, 0x242070db, 0xc1bdceee, 0xf57c0faf, 0x4787c62a, 0xa8304613, 0xfd469501,
        0x698098d8, 0x8b44f7af, 0xffff5bb1, 0x895cd7be, 0x6b901122, 0xfd987193, 0xa679438e, 0x49b40821,
        0xf61e2562, 0xc040b340, 0x265e5a51, 0xe9b6c7aa, 0xd62f105d, 0x02441453, 0xd8a1e681, 0xe7d3fbc8,
        0x21e1cde6, 0xc33707d6, 0xf4d50d87, 0x455a14ed, 0xa9e3e905, 0xfcefa3f8, 0x676f02d9, 0x8d2a4c8a,
        0xfffa3942, 0x8771f681, 0x6d9d6122, 0xfde5380c, 0xa4beea44, 0x4bdecfa9, 0xf6bb4b60, 0xbebfbc70,
        0x289b7ec6, 0xeaa127fa, 0xd4ef3085, 0x04881d05, 0xd9d4d039, 0xe6db99e5, 0x1fa27cf8, 0xc4ac5665,
        0xf4292244, 0x432aff97, 0xab9423a7, 0xfc93a039, 0x655b59c3, 0x8f0ccc92, 0xffeff47d, 0x85845dd1,
        0x6fa87e4f, 0xfe2ce6e0, 0xa3014314, 0x4e0811a1, 0xf7537e82, 0xbd3af235, 0x2ad7d2bb, 0xeb86d391
    ];

    const S = [
        7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22,
        5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20,
        4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23,
        6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21
    ];

    for (let i = 0; i < bytes.length; i += 64) {
        const M: number[] = [];
        for (let j = 0; j < 16; j++) {
            M[j] = bytes[i + j * 4] | (bytes[i + j * 4 + 1] << 8) | (bytes[i + j * 4 + 2] << 16) | (bytes[i + j * 4 + 3] << 24);
        }

        let AA = a, BB = b, CC = c, DD = d;

        for (let j = 0; j < 64; j++) {
            let F: number, g: number;
            if (j < 16) {
                F = (BB & CC) | (~BB & DD);
                g = j;
            } else if (j < 32) {
                F = (DD & BB) | (~DD & CC);
                g = (5 * j + 1) % 16;
            } else if (j < 48) {
                F = BB ^ CC ^ DD;
                g = (3 * j + 5) % 16;
            } else {
                F = CC ^ (BB | ~DD);
                g = (7 * j) % 16;
            }

            F = (F + AA + K[j] + M[g]) >>> 0;
            AA = DD;
            DD = CC;
            CC = BB;
            BB = (BB + rotateLeft(F, S[j])) >>> 0;
        }

        a = (a + AA) >>> 0;
        b = (b + BB) >>> 0;
        c = (c + CC) >>> 0;
        d = (d + DD) >>> 0;
    }

    function toHex(n: number): string {
        let hex = '';
        for (let i = 0; i < 4; i++) {
            hex += ((n >> (i * 8)) & 0xFF).toString(16).padStart(2, '0');
        }
        return hex;
    }

    return toHex(a) + toHex(b) + toHex(c) + toHex(d);
}

/**
 * Base64 encode/decode
 */
export function base64Encode(text: string): string {
    try {
        return btoa(unescape(encodeURIComponent(text)));
    } catch {
        return '[Encoding Error]';
    }
}

export function base64Decode(encoded: string): string {
    try {
        return decodeURIComponent(escape(atob(encoded)));
    } catch {
        return '[Decoding Error: Invalid Base64]';
    }
}

/**
 * Caesar Cipher
 */
export function caesarEncrypt(text: string, shift: number): string {
    return text.split('').map(char => {
        const code = char.charCodeAt(0);
        if (code >= 65 && code <= 90) {
            return String.fromCharCode(((code - 65 + shift) % 26 + 26) % 26 + 65);
        }
        if (code >= 97 && code <= 122) {
            return String.fromCharCode(((code - 97 + shift) % 26 + 26) % 26 + 97);
        }
        return char;
    }).join('');
}

export function caesarDecrypt(text: string, shift: number): string {
    return caesarEncrypt(text, -shift);
}

/**
 * Password Generator
 */
export function generatePassword(length: number = 16, options: {
    uppercase?: boolean;
    lowercase?: boolean;
    numbers?: boolean;
    symbols?: boolean;
} = {}): string {
    const {
        uppercase = true,
        lowercase = true,
        numbers = true,
        symbols = true,
    } = options;

    let chars = '';
    if (uppercase) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (lowercase) chars += 'abcdefghijklmnopqrstuvwxyz';
    if (numbers) chars += '0123456789';
    if (symbols) chars += '!@#$%^&*()_+-=[]{}|;:,.<>?';

    if (!chars) chars = 'abcdefghijklmnopqrstuvwxyz';

    const array = new Uint32Array(length);
    crypto.getRandomValues(array);

    return Array.from(array, (x) => chars[x % chars.length]).join('');
}

/**
 * Calculate password strength
 */
export function calculatePasswordStrength(password: string): {
    score: number;
    label: string;
    color: string;
} {
    let score = 0;

    if (password.length >= 8) score += 1;
    if (password.length >= 12) score += 1;
    if (password.length >= 16) score += 1;
    if (/[a-z]/.test(password)) score += 1;
    if (/[A-Z]/.test(password)) score += 1;
    if (/[0-9]/.test(password)) score += 1;
    if (/[^a-zA-Z0-9]/.test(password)) score += 2;

    if (score <= 2) return { score, label: 'WEAK', color: '#ff0040' };
    if (score <= 4) return { score, label: 'FAIR', color: '#ffff00' };
    if (score <= 6) return { score, label: 'GOOD', color: '#00f0ff' };
    return { score, label: 'STRONG', color: '#00ff41' };
}
