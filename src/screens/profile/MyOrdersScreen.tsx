import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { colors } from "../../constants/colors";

export const MyOrdersScreen = () => (
  <View style={styles.container}>
    <Text style={styles.title}>My Orders</Text>
    <Text style={styles.subtitle}>Review your recent deliveries and order history.</Text>
    <View style={styles.card}>
      <Text style={styles.cardTitle}>No active orders yet</Text>
      <Text style={styles.cardText}>Start ordering from local favorites and track everything in one place.</Text>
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
  card: {
    backgroundColor: colors.surface,
    padding: 20,
    borderRadius: 24,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 8
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.text,
    marginBottom: 8
  },
  cardText: {
    color: colors.subtitle,
    lineHeight: 22
  }
});
