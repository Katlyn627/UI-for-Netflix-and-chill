import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { DiscoverScreen } from "../../screens/discover/DiscoverScreen";
import { UserProfileScreen } from "../../screens/profile/UserProfileScreen";

export type DiscoverStackParamList = {
  DiscoverHome: undefined;
  UserProfile: { userId: string };
};

const Stack = createNativeStackNavigator<DiscoverStackParamList>();

export function DiscoverStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="DiscoverHome" component={DiscoverScreen} options={{ headerShown: false }} />
      <Stack.Screen
        name="UserProfile"
        component={UserProfileScreen}
        options={{ title: "Profile", headerTransparent: true, headerTintColor: "#F5F3EF" }}
      />
    </Stack.Navigator>
  );
}
