import React, { createContext, useContext, useMemo, useState } from 'react';
import { mockMessages, initialPeople, soundPreferences } from '@/src/data/mock';
import {
  DisplaySettings,
  GlyphMessage,
  OperatingMode,
  PriorityPerson,
  SoundGlyphDevice,
  SoundPreference,
} from '@/src/types';

interface AppStateValue {
  device: SoundGlyphDevice;
  mode: OperatingMode;
  display: DisplaySettings;
  people: PriorityPerson[];
  sounds: SoundPreference[];
  message: GlyphMessage;
  feedback: string | null;
  setMode: (mode: OperatingMode) => void;
  toggleConnection: () => void;
  setDisplay: (settings: Partial<DisplaySettings>) => void;
  setSoundEnabled: (id: string, enabled: boolean) => void;
  addPerson: (name: string, nickname?: string) => void;
  removePerson: (id: string) => void;
  setPersonPriority: (id: string, priority: 'normal' | 'high') => void;
  simulateMessage: () => void;
  showFeedback: (message: string) => void;
  clearFeedback: () => void;
}

const AppStateContext = createContext<AppStateValue | null>(null);

const initialDevice: SoundGlyphDevice = {
  name: 'SoundGlyph One',
  connected: false,
  battery: 82,
  firmwareVersion: '0.9.4 mock',
  deviceId: 'SG-01A7-42',
  rssi: '—',
  lastLatency: '—',
};

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [device, setDevice] = useState(initialDevice);
  const [mode, setMode] = useState<OperatingMode>('smartphone');
  const [display, setDisplayState] = useState<DisplaySettings>({
    textSize: 'medium',
    position: 'center',
    emoteIntensity: 'medium',
    informationStyle: 'text-icon',
  });
  const [people, setPeople] = useState<PriorityPerson[]>(initialPeople);
  const [sounds, setSounds] = useState<SoundPreference[]>(soundPreferences);
  const [messageIndex, setMessageIndex] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);

  const value = useMemo<AppStateValue>(
    () => ({
      device,
      mode,
      display,
      people,
      sounds,
      message: mockMessages[messageIndex],
      feedback,
      setMode,
      toggleConnection: () =>
        setDevice((current) => ({
          ...current,
          connected: !current.connected,
          rssi: current.connected ? '—' : '-48 dBm',
          lastLatency: current.connected ? '—' : '42 ms',
        })),
      setDisplay: (settings) => setDisplayState((current) => ({ ...current, ...settings })),
      setSoundEnabled: (id, enabled) =>
        setSounds((current) => current.map((sound) => (sound.id === id ? { ...sound, enabled } : sound))),
      addPerson: (name, nickname) =>
        setPeople((current) => [
          ...current,
          { id: `${Date.now()}`, name, nickname: nickname || undefined, priority: 'normal' },
        ]),
      removePerson: (id) => setPeople((current) => current.filter((person) => person.id !== id)),
      setPersonPriority: (id, priority) =>
        setPeople((current) => current.map((person) => (person.id === id ? { ...person, priority } : person))),
      simulateMessage: () => setMessageIndex((current) => (current + 1) % mockMessages.length),
      showFeedback: setFeedback,
      clearFeedback: () => setFeedback(null),
    }),
    [device, mode, display, people, sounds, messageIndex, feedback],
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  const state = useContext(AppStateContext);
  if (!state) throw new Error('useAppState must be used inside AppStateProvider');
  return state;
}