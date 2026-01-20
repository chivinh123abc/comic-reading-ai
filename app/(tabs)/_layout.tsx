import { View, Text } from 'react-native'
import React from 'react'
import { Tabs } from 'expo-router'
import { Ionicons, AntDesign } from '@expo/vector-icons';

const TabsLayout = () => {
  return (
    <Tabs screenOptions={{
      tabBarActiveTintColor: '#e91e63',
      // tabBarInactiveTintColor: '#6af11c',
      tabBarStyle: {
        backgroundColor: '#f8f8f8',
        borderTopWidth: 1,
        borderTopColor: '#9c9c9c',
        height: 90,
        paddingBottom: 30,
        paddingTop: 10,
      }, tabBarLabelStyle: {
        fontSize: 12,
        fontWeight: '600',
      },
      headerShown: false,
    }}>
      <Tabs.Screen name='index' options={{
        title: "Home", tabBarIcon: ({ color, size }) => (
          <AntDesign name="home" size={size} color={color} />
        )
      }} />
      <Tabs.Screen name='settings' options={{
        title: "Settings", tabBarIcon: ({ color, size }) => (
          <AntDesign name="setting" size={size} color={color} />
        )
      }} />
    </Tabs>

  )
}

export default TabsLayout