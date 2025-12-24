import React from "react";
import { Pressable, Text, StyleSheet, ViewStyle } from "react-native";
import { theme } from "../theme/theme";

type Variant = "primary" | "secondary" | "ghost";

export function AppButton({
  title,
  onPress,
  variant = "primary",
  style,
  disabled,
}: {
  title: string;
  onPress: () => void;
  variant?: Variant;
  style?: ViewStyle;
  disabled?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.base,
        styles[variant],
        disabled && styles.disabled,
        pressed && !disabled && { transform: [{ scale: 0.98 }] },
        style,
      ]}
      accessibilityRole="button"
    >
      <Text style={styles.text}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    height: 48,
    paddingHorizontal: theme.space[4],
    borderRadius: theme.radius[2],
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
  },
  primary: { backgroundColor: theme.colors.red, borderColor: "transparent" },
  secondary: {
    backgroundColor: "rgba(231,221,200,0.10)",
    borderColor: "rgba(231,221,200,0.18)",
  },
  ghost: { backgroundColor: "transparent", borderColor: "rgba(245,243,239,0.14)" },
  text: { color: theme.colors.text, fontSize: theme.type.size.md, fontWeight: "700" },
  disabled: { opacity: 0.5 },
});
