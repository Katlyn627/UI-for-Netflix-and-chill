import React from "react";
import { View, StyleSheet, ViewStyle } from "react-native";
import { theme } from "../theme/theme";

export function Card({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

export function PosterFrame({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return <View style={[styles.poster, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    borderRadius: theme.radius[3],
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.stroke,
    overflow: "hidden",
    ...theme.shadow.e1,
  },
  poster: {
    borderRadius: theme.radius[4],
    borderWidth: 1,
    borderColor: "rgba(231,221,200,0.18)",
    backgroundColor: "rgba(0,0,0,0.22)",
    overflow: "hidden",
  },
});
