import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { ChatListScreen } from "../../screens/chat/ChatListScreen";
import { ChatThreadScreen } from "../../screens/chat/ChatThreadScreen";

export type ChatStackParamList = {
  ChatList: undefined;
  ChatThread: { threadId: string; userId: string };
};

const Stack = createNativeStackNavigator<ChatStackParamList>();

export function ChatStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="ChatList" component={ChatListScreen} options={{ headerShown: false }} />
      <Stack.Screen
        name="ChatThread"
        component={ChatThreadScreen}
        options={{ title: "Chat", headerTransparent: true, headerTintColor: "#F5F3EF" }}
      />
    </Stack.Navigator>
  );
}
