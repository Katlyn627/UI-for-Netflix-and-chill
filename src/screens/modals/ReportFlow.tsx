import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { theme } from "../../theme/theme";
import { Card } from "../../components/Card";
import { AppButton } from "../../components/AppButton";

export function ReportFlow({ navigation, route }: any) {
  const { targetUserId } = route.params;

  return (
    <View style={styles.backdrop}>
      <Pressable style={styles.scrim} onPress={() => navigation.goBack()} />
      <Card style={styles.modal}>
        <Text style={styles.h1}>Report</Text>
        <Text style={styles.p}>Target: {targetUserId}</Text>
        <Text style={styles.p}>Replace with: reason → details → submit</Text>

        <View style={{ height: theme.space[4] }} />

        <AppButton title="Submit Report" onPress={() => navigation.goBack()} />
        <View style={{ height: theme.space[3] }} />
        <AppButton title="Cancel" variant="ghost" onPress={() => navigation.goBack()} />
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, justifyContent: "center", padding: theme.space[5] },
  scrim: { ...StyleSheet.absoluteFillObject, backgroundColor: "rgba(0,0,0,0.55)" },
  modal: { padding: theme.space[5] },
  h1: { color: theme.colors.text, fontSize: theme.type.size.xl, fontWeight: "800" },
  p: { color: "rgba(184,179,170,0.9)", marginTop: 8 },
});
