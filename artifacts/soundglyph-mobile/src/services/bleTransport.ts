import { GlyphMessage, SoundGlyphDevice } from '@/src/types';

export type TransportConnectionState = 'disconnected' | 'connecting' | 'connected' | 'error';

export interface SoundGlyphBLETransport {
  connect(): Promise<void>;
  disconnect(): Promise<void>;
  getConnectionState(): TransportConnectionState;
  sendGlyph(message: GlyphMessage): Promise<void>;
  ping(): Promise<number>;
  getTelemetry(): Promise<Pick<SoundGlyphDevice, 'battery' | 'rssi' | 'lastLatency'>>;
  subscribe(listener: (state: TransportConnectionState) => void): () => void;
  subscribeError(listener: (error: Error) => void): () => void;
}

/**
 * Real BLE transport will be implemented only after the SoundGlyph firmware
 * team confirms the BLE service, characteristics, MTU/fragmentation behavior,
 * and acknowledgement policy.
 *
 * No Bluetooth permissions, scanning, UUIDs, GATT services, or native BLE
 * library details belong in this prototype.
 */