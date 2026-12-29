
import React from 'react';

import { createNativeStackNavigator } from '@react-navigation/native-stack';

import AuthNavigator from '../features/auth/navigation/AuthNavigator';
import MainTabNavigator from './MainTabNavigator';

export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Auth"
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen
        name="Auth"
        component={AuthNavigator}
      />

      <Stack.Screen
        name="Main"
        component={MainTabNavigator}
      />
    </Stack.Navigator>
  );
}
