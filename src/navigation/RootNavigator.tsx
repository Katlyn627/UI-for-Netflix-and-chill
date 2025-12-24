import React from "react";
import { NavigationContainer, DarkTheme } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import type { RootStackParamList } from "./types";

import { AuthNavigator } from "./AuthNavigator";
import { MainTabs } from "./MainTabs";

import { FiltersSheet } from "../screens/modals/FiltersSheet";
import { MoviePickerSheet } from "../screens/modals/MoviePickerSheet";
import { WatchInviteModal } from "../screens/modals/WatchInviteModal";
import { ReportFlow } from "../screens/modals/ReportFlow";

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  const isAuthed = true; // TODO: replace with real auth state

  return (
    <NavigationContainer theme={DarkTheme}>
      <Stack.Navigator>
        {!isAuthed ? (
          <Stack.Screen name="Auth" component={AuthNavigator} options={{ headerShown: false }} />
        ) : (
          <Stack.Screen name="Main" component={MainTabs} options={{ headerShown: false }} />
        )}

        <Stack.Group screenOptions={{ presentation: "modal", headerShown: false }}>
          <Stack.Screen name="WatchInviteModal" component={WatchInviteModal} />
          <Stack.Screen name="ReportFlow" component={ReportFlow} />
        </Stack.Group>

        <Stack.Group screenOptions={{ presentation: "transparentModal", headerShown: false }}>
          <Stack.Screen name="FiltersSheet" component={FiltersSheet} />
          <Stack.Screen name="MoviePickerSheet" component={MoviePickerSheet} />
        </Stack.Group>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
