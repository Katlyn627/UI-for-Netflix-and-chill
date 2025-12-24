import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { MyProfileScreen } from "../../screens/profile/MyProfileScreen";

export type ProfileStackParamList = { ProfileHome: undefined };

const Stack = createNativeStackNavigator<ProfileStackParamList>();

export function ProfileStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="ProfileHome" component={MyProfileScreen} options={{ headerShown: false }} />
    </Stack.Navigator>
  );
}
