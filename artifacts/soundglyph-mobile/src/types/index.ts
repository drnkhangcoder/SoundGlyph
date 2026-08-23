export type OperatingMode = 'smartphone' | 'standalone';
export type PersonPriority = 'normal' | 'high';
export type DisplayTextSize = 'small' | 'medium' | 'large';
export type DisplayPosition = 'top' | 'center' | 'bottom';
export type EmoteIntensity = 'off' | 'low' | 'medium' | 'high';
export type InformationStyle = 'text' | 'icon' | 'text-icon';

export interface SoundGlyphDevice {
  name: string;
  connected: boolean;
  battery: number;
  firmwareVersion: string;
  deviceId: string;
  rssi: string;
  lastLatency: string;
}

export interface PriorityPerson {
  id: string;
  name: string;
  nickname?: string;
  priority: PersonPriority;
}

export interface SoundPreference {
  id: string;
  label: string;
  icon: string;
  enabled: boolean;
}

export interface DisplaySettings {
  textSize: DisplayTextSize;
  position: DisplayPosition;
  emoteIntensity: EmoteIntensity;
  informationStyle: InformationStyle;
}

export type GlyphMessage = {
  id: string;
  text?: string;
  icon?: string;
  priority: 'low' | 'normal' | 'high' | 'critical';
  durationMs: number;
  confidence?: number;
  timestamp: number;
  target?: 'display' | 'alert';
};