import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { CinematicBackground } from "../../components/CinematicBackground";
import { Card, PosterFrame } from "../../components/Card";
import { AppButton } from "../../components/AppButton";
import { theme } from "../../theme/theme";

export function UserProfileScreen({ route, navigation }: any) {
  const { userId } = route.params;

  return (
    <CinematicBackground>
      <View style={styles.container}>
        <PosterFrame style={{ height: 320, justifyContent: "center", alignItems: "center" }}>
          <Text style={{ color: theme.colors.muted }}>User poster / photos</Text>
        </PosterFrame>

        <View style={{ height: theme.space[5] }} />

        <Card style={{ padding: theme.space[5] }}>
          <Text style={styles.h2}>User: {userId}</Text>
          <Text style={styles.p}>Compatibility + prompts + movies go here.</Text>

          <View style={{ height: theme.space[4] }} />

          <AppButton title="Invite to Watch" onPress={() => navigation.navigate("WatchInviteModal", { userId })} />
          <View style={{ height: theme.space[3] }} />
          <AppButton title="Report" variant="ghost" onPress={() => navigation.navigate("ReportFlow", { targetUserId: userId })} />
        </Card>
      </View>
    </CinematicBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: theme.space[5], paddingTop: theme.space[7] },
  h2: { color: theme.colors.text, fontSize: theme.type.size.xl, fontWeight: "800" },
  p: { marginTop: 8, color: "rgba(184,179,170,0.9)" },
});
