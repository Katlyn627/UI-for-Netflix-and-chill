import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { theme } from "../../theme/theme";

export function MoviePickerSheet({ navigation, route }: any) {
  const mode = route?.params?.mode ?? "invite";

  return (
    <View style={styles.backdrop}>
      <Pressable style={styles.scrim} onPress={() => navigation.goBack()} />
      <View style={styles.sheet}>
        <Text style={styles.h1}>Movie Picker</Text>
        <Text style={styles.p}>Mode: {mode}. Replace with search + results + selection.</Text>

        <Pressable onPress={() => navigation.goBack()} style={styles.close}>
          <Text style={styles.closeText}>Done</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, justifyContent: "flex-end" },
  scrim: { ...StyleSheet.absoluteFillObject, backgroundColor: "rgba(0,0,0,0.55)" },
  sheet: {
    backgroundColor: theme.colors.surface,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: theme.colors.stroke,
  },
  h1: { color: theme.colors.text, fontSize: theme.type.size.xl, fontWeight: "800" },
  p: { color: "rgba(184,179,170,0.9)", marginTop: 8 },
  close: { marginTop: 16, paddingVertical: 12 },
  closeText: { color: theme.colors.gold, fontWeight: "800" },
});
