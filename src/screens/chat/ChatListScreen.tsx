import React from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { CinematicBackground } from "../../components/CinematicBackground";
import { TicketStub } from "../../components/TicketStub";
import { Card } from "../../components/Card";
import { theme } from "../../theme/theme";

export function ChatListScreen({ navigation }: any) {
  return (
    <CinematicBackground>
      <View style={styles.container}>
        <TicketStub title="Chats" subtitle="Your conversations" rightTag="NEW" />
        <View style={{ height: theme.space[5] }} />

        <Pressable onPress={() => navigation.navigate("ChatThread", { threadId: "t1", userId: "u1" })}>
          <Card style={styles.row}>
            <Text style={styles.name}>Alex</Text>
            <Text style={styles.snip}>“Pick a movie for tonight?”</Text>
          </Card>
        </Pressable>
      </View>
    </CinematicBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: theme.space[5], paddingTop: theme.space[7] },
  row: { padding: theme.space[5] },
  name: { color: theme.colors.text, fontSize: theme.type.size.lg, fontWeight: "700" },
  snip: { marginTop: 6, color: "rgba(184,179,170,0.9)" },
});
