import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import type { MainTabParamList } from "./types";
import { theme } from "../theme/theme";

import { DiscoverStack } from "./stacks/DiscoverStack";
import { MatchesStack } from "./stacks/MatchesStack";
import { ChatStack } from "./stacks/ChatStack";
import { MoviesStack } from "./stacks/MoviesStack";
import { ProfileStack } from "./stacks/ProfileStack";

const Tab = createBottomTabNavigator<MainTabParamList>();

export function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "rgba(11,11,16,0.92)",
          borderTopColor: "rgba(245,243,239,0.10)",
        },
        tabBarActiveTintColor: theme.colors.text,
        tabBarInactiveTintColor: "rgba(184,179,170,0.85)",
      }}
    >
      <Tab.Screen name="Discover" component={DiscoverStack} />
      <Tab.Screen name="Matches" component={MatchesStack} />
      <Tab.Screen name="Chat" component={ChatStack} />
      <Tab.Screen name="Movies" component={MoviesStack} />
      <Tab.Screen name="Profile" component={ProfileStack} />
    </Tab.Navigator>
  );
}
