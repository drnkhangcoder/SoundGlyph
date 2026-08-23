import React from 'react';
import { Platform, StyleSheet } from 'react-native';
import { Tabs } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { useColors } from '@/hooks/useColors';

export default function TabLayout() {
  const colors = useColors();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.mutedForeground,
        tabBarStyle: {
          backgroundColor: colors.background,
          borderTopColor: colors.border,
          borderTopWidth: StyleSheet.hairlineWidth,
          height: Platform.OS === 'web' ? 84 : 82,
          paddingBottom: Platform.OS === 'web' ? 28 : 12,
          paddingTop: 8,
        },
        tabBarLabelStyle: { fontFamily: 'Inter_500Medium', fontSize: 10 },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: ({ color, size }) => <Feather name="home" color={color} size={size} /> }} />
      <Tabs.Screen name="live" options={{ title: 'Live', tabBarIcon: ({ color, size }) => <Feather name="radio" color={color} size={size} /> }} />
      <Tabs.Screen name="people" options={{ title: 'People', tabBarIcon: ({ color, size }) => <Feather name="users" color={color} size={size} /> }} />
      <Tabs.Screen name="display" options={{ title: 'Display', tabBarIcon: ({ color, size }) => <Feather name="eye" color={color} size={size} /> }} />
      <Tabs.Screen name="device" options={{ title: 'Device', tabBarIcon: ({ color, size }) => <Feather name="cpu" color={color} size={size} /> }} />
    </Tabs>
  );
}