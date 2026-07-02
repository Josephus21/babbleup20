import { Injectable } from '@angular/core';
import { from, Observable, of } from 'rxjs';
import { map, switchMap } from 'rxjs/operators';

export interface TokenPayload {
  token: string;
  expires: number;
  fingerprint: string;
}

@Injectable({
  providedIn: 'root'
})

export class SecurityService {
  private readonly TOKEN_KEY = 'secure_auth_token';
  private readonly TOKEN_LIFETIME = 7 * 24 * 60 * 60 * 1000; // 7 days
  private encryptionKey: Promise<CryptoKey>;

  constructor() {
    this.encryptionKey = this.initializeEncryption();
  }

  private async initializeEncryption(): Promise<CryptoKey> {
    try {
      const keyMaterial = this.generateKeyMaterial();
      const keyData = Uint8Array.from(keyMaterial, c => c.charCodeAt(0)).slice(0, 32);
      
      return await crypto.subtle.importKey(
        'raw',
        keyData,
        { name: 'AES-GCM', length: 256 },
        false,
        ['encrypt', 'decrypt']
      );
    } catch (error) {
      console.error('Failed to initialize encryption:', error);
      throw error;
    }
  }

  private generateKeyMaterial(): string {
    // Generate a key from browser fingerprint and other unique identifiers
    const fingerprint = this.generateFingerprint();
    return `${fingerprint}-${window.crypto.getRandomValues(new Uint32Array(1))[0]}`;
  }

  private generateFingerprint(): string {
    // Create a fingerprint from various browser properties
    const fingerprint = [
      navigator.userAgent,
      navigator.hardwareConcurrency,
      navigator.deviceMemory,
      screen.width,
      screen.height,
      screen.colorDepth
    ].join('|');
    
    return btoa(fingerprint).substring(0, 32); // Return first 32 chars of base64
  }

  async encryptToken(token: string): Promise<string> {
    const key = await this.encryptionKey;
    const encoder = new TextEncoder();
    const iv = window.crypto.getRandomValues(new Uint8Array(12));
    
    const encrypted = await window.crypto.subtle.encrypt(
      { name: 'AES-GCM', iv },
      key,
      encoder.encode(token)
    );
  
    const combined = new Uint8Array(iv.length + encrypted.byteLength);
    combined.set(iv);
    combined.set(new Uint8Array(encrypted), iv.length);
  
    return btoa(String.fromCharCode(...Array.from(combined)));
  }

  async decryptToken(encrypted: string): Promise<string | null> {
    try {
      const key = await this.encryptionKey;
      const encryptedData = Uint8Array.from(atob(encrypted), c => c.charCodeAt(0));
      const iv = encryptedData.slice(0, 12);
      const data = encryptedData.slice(12);
  
      const decrypted = await window.crypto.subtle.decrypt(
        { name: 'AES-GCM', iv },
        key,
        data
      );
  
      return new TextDecoder().decode(decrypted);
    } catch (error) {
      console.error('Failed to decrypt token:', error);
      return null;
    }
  }

  createSecureToken(token: string): TokenPayload {
    return {
      token,
      expires: Date.now() + this.TOKEN_LIFETIME,
      fingerprint: this.generateFingerprint()
    };
  }

  validateToken(tokenData: TokenPayload, requestFingerprint: string): boolean {
    return (
      tokenData &&
      tokenData.expires > Date.now() &&
      tokenData.fingerprint === requestFingerprint
    );
  }

  // Store encrypted token
  storeToken(token: string): Observable<boolean> {
    return from(this.encryptToken(JSON.stringify(this.createSecureToken(token))))
      .pipe(
        map(encrypted => {
          try {
            localStorage.setItem(this.TOKEN_KEY, encrypted);
            return true;
          } catch (error) {
            console.error('Failed to store token:', error);
            return false;
          }
        })
      );
  }

  // Retrieve and validate token
  getValidToken(): Observable<string | null> {
    const encrypted = localStorage.getItem(this.TOKEN_KEY);
    if (!encrypted) return of(null);

    return from(this.decryptToken(encrypted)).pipe(
      switchMap(decrypted => {
        if (!decrypted) return of(null);

        try {
          const tokenData: TokenPayload = JSON.parse(decrypted);
          const currentFingerprint = this.generateFingerprint();
          if (this.validateToken(tokenData, currentFingerprint)) {
            return of(tokenData.token);
          }
          
          // Token is invalid, clean up
          this.clearToken();
          return of(null);
        } catch (error) {
          console.error('Error parsing token:', error);
          this.clearToken();
          return of(null);
        }
      })
    );
  }

  clearToken(): void {
    localStorage.removeItem(this.TOKEN_KEY);
  }
}
