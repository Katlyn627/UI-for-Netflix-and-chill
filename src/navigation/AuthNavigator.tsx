import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import type { AuthStackParamList } from "./types";

import { WelcomeScreen } from "../screens/auth/WelcomeScreen";
import { PreferencesScreen } from "../screens/auth/PreferencesScreen";
import { TasteScreen } from "../screens/auth/TasteScreen";

const Stack = createNativeStackNavigator<AuthStackParamList>();

export function AuthNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen name="Preferences" component={PreferencesScreen} />
      <Stack.Screen name="Taste" component={TasteScreen} />
    </Stack.Navigator>
  );
}
