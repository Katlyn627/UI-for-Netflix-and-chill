import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { CinematicBackground } from "../../components/CinematicBackground";
import { TicketStub } from "../../components/TicketStub";
import { Card, PosterFrame } from "../../components/Card";
import { ActionDock } from "../../components/ActionDock";
import { AppButton } from "../../components/AppButton";
import { theme } from "../../theme/theme";

export function DiscoverScreen({ navigation }: any) {
  return (
    <CinematicBackground>
      <View style={styles.container}>
        <TicketStub title="Now Showing" subtitle="Swipe to meet your next co-star" rightTag="LIVE" />

        <View style={{ height: theme.space[5] }} />

        <Card style={{ padding: theme.space[5] }}>
          <Text style={styles.h2}>Swipe Deck Placeholder</Text>
          <View style={{ height: theme.space[4] }} />
          <PosterFrame style={{ height: 320, justifyContent: "center", alignItems: "center" }}>
            <Text style={{ color: theme.colors.muted }}>Poster card goes here</Text>
          </PosterFrame>

          <View style={{ height: theme.space[5] }} />
          <AppButton title="Open Filters" variant="secondary" onPress={() => navigation.navigate("FiltersSheet")} />
        </Card>

        <View style={{ flex: 1 }} />

        <ActionDock
          onSkip={() => {}}
          onSave={() => {}}
          onLike={() => navigation.navigate("UserProfile", { userId: "demo-user" })}
          onSuper={() => {}}
        />
      </View>
    </CinematicBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: theme.space[5], paddingTop: theme.space[7] },
  h2: { color: theme.colors.text, fontSize: theme.type.size.lg, fontWeight: "700" },
});
