import { GlyphMessage, PriorityPerson, SoundPreference } from '@/src/types';

export const initialPeople: PriorityPerson[] = [
  { id: 'maya', name: 'Maya Chen', nickname: 'Maya', priority: 'high' },
  { id: 'alex', name: 'Alex Rivera', nickname: 'Alex', priority: 'normal' },
];

export const soundPreferences: SoundPreference[] = [
  { id: 'alarm', label: 'Alarm', icon: 'bell', enabled: true },
  { id: 'siren', label: 'Siren', icon: 'alert-triangle', enabled: true },
  { id: 'horn', label: 'Vehicle horn', icon: 'volume-2', enabled: true },
  { id: 'doorbell', label: 'Doorbell', icon: 'home', enabled: false },
  { id: 'knock', label: 'Knock', icon: 'circle-dot', enabled: false },
  { id: 'baby', label: 'Baby crying', icon: 'heart', enabled: true },
  { id: 'phone', label: 'Phone ringing', icon: 'phone', enabled: true },
  { id: 'dog', label: 'Dog barking', icon: 'volume', enabled: false },
];

export const mockMessages: GlyphMessage[] = [
  {
    id: 'meeting',
    text: 'Tomorrow · 08:00 · Meeting',
    icon: 'calendar',
    priority: 'normal',
    durationMs: 5000,
    confidence: 0.98,
    timestamp: Date.now(),
    target: 'display',
  },
  {
    id: 'doorbell',
    text: 'Doorbell detected',
    icon: 'bell',
    priority: 'high',
    durationMs: 4000,
    confidence: 0.91,
    timestamp: Date.now(),
    target: 'alert',
  },
  {
    id: 'attention',
    text: 'Maya is nearby',
    icon: 'user',
    priority: 'high',
    durationMs: 4000,
    confidence: 0.87,
    timestamp: Date.now(),
    target: 'display',
  },
  {
    id: 'alarm',
    text: 'Alarm detected',
    icon: 'alert-circle',
    priority: 'critical',
    durationMs: 3500,
    confidence: 0.95,
    timestamp: Date.now(),
    target: 'alert',
  },
];