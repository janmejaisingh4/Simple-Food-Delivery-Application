import React from "react";
import { StyleSheet, Switch, Text, View } from "react-native";
import { colors } from "../../constants/colors";

export const SettingsScreen = () => (
  <View style={styles.container}>
    <Text style={styles.title}>Settings</Text>
    <Text style={styles.subtitle}>Manage notifications, privacy, and app preferences.</Text>
    <View style={styles.settingItem}>
      <View>
        <Text style={styles.settingLabel}>Notifications</Text>
        <Text style={styles.settingDescription}>Enable order updates and special offers.</Text>
      </View>
      <Switch value={true} thumbColor={colors.primary} />
    </View>
    <View style={styles.settingItem}>
      <View>
        <Text style={styles.settingLabel}>Dark mode</Text>
        <Text style={styles.settingDescription}>Use system theme or schedule dark mode.</Text>
      </View>
      <Switch value={false} thumbColor={colors.primary} />
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 16,
    paddingTop: 24
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: colors.text,
    marginBottom: 8
  },
  subtitle: {
    color: colors.subtitle,
    marginBottom: 20
  },
  settingItem: {
    backgroundColor: colors.surface,
    borderRadius: 20,
    padding: 18,
    marginBottom: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 4
  },
  settingLabel: {
    color: colors.text,
    fontWeight: "700",
    marginBottom: 4
  },
  settingDescription: {
    color: colors.subtitle,
    maxWidth: "84%"
  }
});
