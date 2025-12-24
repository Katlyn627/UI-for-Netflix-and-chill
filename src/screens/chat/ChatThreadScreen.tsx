import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { CinematicBackground } from "../../components/CinematicBackground";
import { AppButton } from "../../components/AppButton";
import { Card } from "../../components/Card";
import { theme } from "../../theme/theme";

export function ChatThreadScreen({ route, navigation }: any) {
  const { userId } = route.params;

  return (
    <CinematicBackground>
      <View style={styles.container}>
        <Card style={styles.msg}>
          <Text style={styles.text}>This is a placeholder chat thread.</Text>
        </Card>

        <View style={{ flex: 1 }} />

        <AppButton title="Send Watch Invite" onPress={() => navigation.navigate("WatchInviteModal", { userId })} />
      </View>
    </CinematicBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: theme.space[5], paddingTop: theme.space[7] },
  msg: { padding: theme.space[5] },
  text: { color: theme.colors.text },
});
