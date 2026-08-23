import { GlyphMessage } from '@/src/types';

const priorityRank: Record<GlyphMessage['priority'], number> = {
  low: 0,
  normal: 1,
  high: 2,
  critical: 3,
};

/**
 * App-side delivery policy for the future AI → App → BLE path.
 * The prototype renders messages locally; it does not start a realtime queue.
 */
export function compareGlyphPriority(a: GlyphMessage, b: GlyphMessage): number {
  return priorityRank[b.priority] - priorityRank[a.priority];
}

export function shouldReplaceGlyph(current: GlyphMessage | null, next: GlyphMessage): boolean {
  if (!current) return true;
  if (current.priority === 'critical' && next.priority !== 'critical') return false;
  return compareGlyphPriority(next, current) >= 0;
}