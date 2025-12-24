import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { CinematicBackground } from "../../components/CinematicBackground";
import { TicketStub } from "../../components/TicketStub";
import { Card } from "../../components/Card";
import { AppButton } from "../../components/AppButton";
import { theme } from "../../theme/theme";

export function MyProfileScreen({ navigation }: any) {
  return (
    <CinematicBackground>
      <View style={styles.container}>
        <TicketStub title="Your Ticket" subtitle="Profile • Prompts • Top Movies" rightTag="VIP" />
        <View style={{ height: theme.space[5] }} />

        <Card style={{ padding: theme.space[5] }}>
          <Text style={styles.h2}>Kat (Demo)</Text>
          <Text style={styles.p}>Add your photos, prompts, and Top 5 here.</Text>

          <View style={{ height: theme.space[4] }} />

          <AppButton title="Edit Top 5 Movies" variant="secondary" onPress={() => navigation.navigate("MoviePickerSheet", { mode: "top5" })} />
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
