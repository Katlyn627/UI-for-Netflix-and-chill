import React from "react";
import { View, Text, StyleSheet, ViewStyle } from "react-native";
import Svg, { Circle } from "react-native-svg";
import { theme } from "../theme/theme";

export function TicketStub({
  title,
  subtitle,
  rightTag,
  style,
}: {
  title: string;
  subtitle?: string;
  rightTag?: string;
  style?: ViewStyle;
}) {
  return (
    <View style={[styles.wrap, style]}>
      <View style={styles.row}>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>{title}</Text>
          {!!subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
        </View>
        {!!rightTag && (
          <View style={styles.tag}>
            <Text style={styles.tagText}>{rightTag}</Text>
          </View>
        )}
      </View>

      <View style={styles.perf}>
        <Svg height="10" width="100%">
          {Array.from({ length: 26 }).map((_, i) => (
            <Circle
              key={i}
              cx={10 + i * 14}
              cy={5}
              r={2.3}
              fill="rgba(245,243,239,0.18)"
            />
          ))}
        </Svg>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: theme.colors.surface2,
    borderRadius: theme.radius[3],
    borderWidth: 1,
    borderColor: theme.colors.stroke,
    padding: theme.space[5],
    ...theme.shadow.e1,
  },
  row: { flexDirection: "row", alignItems: "center", gap: theme.space[3] },
  title: { color: theme.colors.text, fontSize: theme.type.size.xl, fontWeight: "700" },
  subtitle: { color: "rgba(184,179,170,0.9)", marginTop: 4 },
  tag: {
    paddingHorizontal: 10,
    height: 28,
    borderRadius: 999,
    backgroundColor: "rgba(212,175,55,0.14)",
    borderWidth: 1,
    borderColor: "rgba(212,175,55,0.22)",
    alignItems: "center",
    justifyContent: "center",
  },
  tagText: { color: theme.colors.text, fontSize: theme.type.size.xs, fontWeight: "700" },
  perf: { marginTop: theme.space[4], opacity: 0.8 },
});
