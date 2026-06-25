/**
 * Web Crypto API utilities for local Zero-Knowledge End-to-End Encryption (E2EE).
 * Derives a secure key from a user passcode using PBKDF2 (SHA-256)
 * and encrypts/decrypts data on-device using AES-GCM (256-bit).
 */

const SALT_STRING = "productividad-e2ee-salt-constant-2026";
const IV_LENGTH = 12; // Standard for AES-GCM

// Helper to convert string to array buffer
function stringToBuffer(str: string): Uint8Array {
  return new TextEncoder().encode(str);
}

// Helper to convert array buffer to string
function bufferToString(buf: ArrayBuffer): string {
  return new TextDecoder().decode(buf);
}

// Helper to convert ArrayBuffer to Base64
function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let binary = "";
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

// Helper to convert Base64 to ArrayBuffer
function base64ToArrayBuffer(base64: string): ArrayBuffer {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes.buffer;
}

/**
 * Derives a WebCrypto Key from a raw passphrase
 */
async function deriveKey(passphrase: string): Promise<CryptoKey> {
  const rawKey = stringToBuffer(passphrase);
  const salt = stringToBuffer(SALT_STRING);

  const baseKey = await crypto.subtle.importKey(
    "raw",
    rawKey as any,
    { name: "PBKDF2" },
    false,
    ["deriveKey"]
  );

  return await crypto.subtle.deriveKey(
    {
      name: "PBKDF2",
      salt: salt as any,
      iterations: 100000,
      hash: "SHA-256",
    },
    baseKey,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"]
  );
}

/**
 * Encrypts data using AES-GCM with a user-supplied passcode.
 * Returns a Base64-encoded string containing both IV and ciphertext.
 */
export async function encryptData(data: string, passcode: string): Promise<string> {
  try {
    const key = await deriveKey(passcode);
    const iv = crypto.getRandomValues(new Uint8Array(IV_LENGTH));
    const encodedData = stringToBuffer(data);

    const ciphertext = await crypto.subtle.encrypt(
      {
        name: "AES-GCM",
        iv: iv as any,
      },
      key,
      encodedData as any
    );

    // Combine IV and Ciphertext for storage
    const combined = new Uint8Array(iv.length + ciphertext.byteLength);
    combined.set(iv, 0);
    combined.set(new Uint8Array(ciphertext), iv.length);

    return arrayBufferToBase64(combined.buffer);
  } catch (error) {
    console.error("Encryption error:", error);
    throw new Error("Error al cifrar los datos");
  }
}

/**
 * Decrypts a Base64-encoded string using AES-GCM with a user-supplied passcode.
 */
export async function decryptData(encryptedBase64: string, passcode: string): Promise<string> {
  try {
    const key = await deriveKey(passcode);
    const combinedBuffer = base64ToArrayBuffer(encryptedBase64);
    const combinedBytes = new Uint8Array(combinedBuffer);

    // Extract IV and ciphertext
    const iv = combinedBytes.slice(0, IV_LENGTH);
    const ciphertext = combinedBytes.slice(IV_LENGTH);

    const decryptedBuffer = await crypto.subtle.decrypt(
      {
        name: "AES-GCM",
        iv: iv as any,
      },
      key,
      ciphertext.buffer as any
    );

    return bufferToString(decryptedBuffer);
  } catch (error) {
    console.error("Decryption error:", error);
    throw new Error("Contraseña incorrecta o datos corruptos");
  }
}
