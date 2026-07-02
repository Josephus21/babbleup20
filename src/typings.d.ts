// Extend the Navigator interface to include deviceMemory
declare interface Navigator {
  deviceMemory?: number;
  // Add other missing properties if needed
}

// Ensure TypeScript understands the Web Crypto API
declare const crypto: Crypto;

declare interface Window {
  crypto: Crypto;
  msCrypto?: Crypto; // For IE 11
}
