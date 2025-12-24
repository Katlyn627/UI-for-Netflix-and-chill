import React from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { CinematicBackground } from "../../components/CinematicBackground";
import { TicketStub } from "../../components/TicketStub";
import { Card } from "../../components/Card";
import { theme } from "../../theme/theme";

export function MoviesScreen({ navigation }: any) {
  return (
    <CinematicBackground>
      <View style={styles.container}>
        <TicketStub title="Movies" subtitle="Favorites • Watchlist • Match picks" rightTag="HD" />
        <View style={{ height: theme.space[5] }} />

        <Pressable onPress={() => navigation.navigate("MovieDetail", { movieId: "tt0111161" })}>
          <Card style={styles.row}>
            <Text style={styles.name}>The Shawshank Redemption</Text>
            <Text style={styles.snip}>Tap for detail</Text>
          </Card>
        </Pressable>

        <View style={{ height: theme.space[4] }} />

        <Pressable onPress={() => navigation.navigate("MoviePickerSheet", { mode: "invite" })}>
          <Card style={styles.row}>
            <Text style={styles.name}>Open Movie Picker</Text>
            <Text style={styles.snip}>Pick a movie to invite a match</Text>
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
