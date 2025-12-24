import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { CinematicBackground } from "../../components/CinematicBackground";
import { AppButton } from "../../components/AppButton";
import { theme } from "../../theme/theme";

export function WelcomeScreen({ navigation }: any) {
  return (
    <CinematicBackground>
      <View style={styles.container}>
        <Text style={styles.title}>Find your co-star</Text>
        <Text style={styles.subtitle}>Movie taste → better matches → watch together.</Text>

        <View style={{ height: theme.space[6] }} />

        <AppButton title="Get started" onPress={() => navigation.navigate("Preferences")} />
      </View>
    </CinematicBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: theme.space[5], justifyContent: "center" },
  title: { color: theme.colors.text, fontSize: theme.type.size.xxl, fontWeight: "800" },
  subtitle: { marginTop: 10, color: "rgba(184,179,170,0.9)", fontSize: theme.type.size.md, lineHeight: 22 },
});
