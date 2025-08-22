// App.js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import PRlarimScreen from './PRlarimScreen';

// Ekranlar
import LoginScreen from './LoginScreen';
import HomeScreen from './HomeScreen';
import DeadliftScreen from './DeadliftScreen';
import SquatScreen from './SquatScreen';
import BenchPressScreen from './BenchPressScreen';
import OhpScreen from './OhpScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{
          headerBackTitle: 'Geri',
          headerTruncatedBackTitle: 'Geri',
          headerBackTitleVisible: true,
          headerTitle: '',
        }}
      >
        {/* Login ekranı mutlaka stack'te olmalı */}
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="Deadlift"
          component={DeadliftScreen}
          options={{ title: '' }}
        />

        <Stack.Screen
          name="Squat"
          component={SquatScreen}
          options={{ title: '' }}
        />

        <Stack.Screen
          name="BenchPress"
          component={BenchPressScreen}
          options={{ title: '' }}
        />

        <Stack.Screen
          name="OhpScreen"
          component={OhpScreen}
          options={{ title: '' }}
        />

        {/* 🔥 Burayı ekledik */}
        <Stack.Screen
          name="PRlarim"
          component={PRlarimScreen}
          options={{ title: 'PR’larım' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
