import { GlyphMessage } from '@/src/types';

export interface SoundGlyphAIAdapter {
  subscribe(listener: (message: GlyphMessage) => void): () => void;
}

/**
 * Development-only adapter used as a boundary for future AI output.
 * The Live screen currently uses local mock data directly so this adapter
 * intentionally emits nothing and performs no inference.
 */
export class MockAIAdapter implements SoundGlyphAIAdapter {
  subscribe(_listener: (message: GlyphMessage) => void): () => void {
    return () => undefined;
  }
}