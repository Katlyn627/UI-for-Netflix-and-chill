import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { MatchesScreen } from "../../screens/matches/MatchesScreen";

export type MatchesStackParamList = { MatchesHome: undefined };

const Stack = createNativeStackNavigator<MatchesStackParamList>();

export function MatchesStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="MatchesHome" component={MatchesScreen} options={{ headerShown: false }} />
    </Stack.Navigator>
  );
}
