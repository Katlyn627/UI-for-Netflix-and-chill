import React from "react";
import { View, StyleSheet, Pressable, Text } from "react-native";
import { theme } from "../theme/theme";

function DockBtn({
  label,
  accent,
  onPress,
}: {
  label: string;
  accent?: "red" | "gold";
  onPress: () => void;
}) {
  const bg =
    accent === "red"
      ? "rgba(229,9,20,0.18)"
      : accent === "gold"
      ? "rgba(212,175,55,0.18)"
      : "rgba(18,18,26,0.70)";

  const border =
    accent === "red"
      ? "rgba(229,9,20,0.28)"
      : accent === "gold"
      ? "rgba(212,175,55,0.28)"
      : "rgba(245,243,239,0.12)";

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.icon,
        { backgroundColor: bg, borderColor: border },
        pressed && { transform: [{ scale: 0.97 }] },
      ]}
      accessibilityRole="button"
      accessibilityLabel={label}
    >
      <Text style={styles.iconText}>{label}</Text>
    </Pressable>
  );
}

export function ActionDock({
  onSkip,
  onSave,
  onLike,
  onSuper,
}: {
  onSkip: () => void;
  onSave: () => void;
  onLike: () => void;
  onSuper: () => void;
}) {
  return (
    <View style={styles.row}>
      <DockBtn label="X" onPress={onSkip} />
      <DockBtn label="★" accent="gold" onPress={onSave} />
      <DockBtn label="♥" accent="red" onPress={onLike} />
      <DockBtn label="⚡" accent="gold" onPress={onSuper} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", justifyContent: "space-evenly", paddingVertical: theme.space[4] },
  icon: {
    width: 56,
    height: 56,
    borderRadius: 20,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  iconText: { color: theme.colors.text, fontSize: 18, fontWeight: "700" },
});
