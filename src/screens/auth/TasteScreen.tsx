import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { CinematicBackground } from "../../components/CinematicBackground";
import { theme } from "../../theme/theme";

export function TasteScreen() {
  return (
    <CinematicBackground>
      <View style={styles.container}>
        <Text style={styles.h1}>Pick your Top 5 movies</Text>
        <Text style={styles.p}>Replace this placeholder with your real UI.</Text>
      </View>
    </CinematicBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: theme.space[5], paddingTop: theme.space[7] },
  h1: { color: theme.colors.text, fontSize: theme.type.size.xl, fontWeight: "700" },
  p: { marginTop: 10, color: "rgba(184,179,170,0.9)", fontSize: theme.type.size.md },
});
