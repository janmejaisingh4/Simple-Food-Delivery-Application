import React from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { colors } from "../../constants/colors";

export const SplashScreen = () => (
  <View style={styles.container}>
    <View style={styles.card}>
      <Text style={styles.title}>Food Delivery</Text>
      <Text style={styles.subtitle}>Preparing your experience...</Text>
      <ActivityIndicator size="large" color={colors.primary} style={styles.spinner} />
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: "center",
    alignItems: "center"
  },
  card: {
    width: "90%",
    borderRadius: 24,
    padding: 28,
    backgroundColor: colors.surface,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 18,
    elevation: 12
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: colors.text,
    marginBottom: 12
  },
  subtitle: {
    color: colors.subtitle,
    fontSize: 16
  },
  spinner: {
    marginTop: 24
  }
});
