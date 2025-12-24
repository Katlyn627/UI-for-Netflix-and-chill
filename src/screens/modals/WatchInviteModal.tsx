import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { theme } from "../../theme/theme";
import { Card } from "../../components/Card";
import { AppButton } from "../../components/AppButton";

export function WatchInviteModal({ navigation, route }: any) {
  const { userId, movieId } = route.params;

  return (
    <View style={styles.backdrop}>
      <Pressable style={styles.scrim} onPress={() => navigation.goBack()} />
      <Card style={styles.modal}>
        <Text style={styles.h1}>Watch Invite</Text>
        <Text style={styles.p}>Invite: {userId}</Text>
        <Text style={styles.p}>Movie: {movieId ?? "(pick one)"}</Text>

        <View style={{ height: theme.space[4] }} />

        <AppButton title="Pick a Movie" variant="secondary" onPress={() => navigation.navigate("MoviePickerSheet", { mode: "invite" })} />
        <View style={{ height: theme.space[3] }} />
        <AppButton title="Send Invite" onPress={() => navigation.goBack()} />
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, justifyContent: "center", padding: theme.space[5] },
  scrim: { ...StyleSheet.absoluteFillObject, backgroundColor: "rgba(0,0,0,0.55)" },
  modal: { padding: theme.space[5] },
  h1: { color: theme.colors.text, fontSize: theme.type.size.xl, fontWeight: "800" },
  p: { color: "rgba(184,179,170,0.9)", marginTop: 8 },
});
