import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { colors } from "../../constants/colors";

export const HelpScreen = () => (
  <ScrollView style={styles.container} contentContainerStyle={styles.content}>
    <Text style={styles.title}>Help Center</Text>
    <Text style={styles.subtitle}>Find quick answers and connect with support.</Text>
    <View style={styles.card}>
      <Text style={styles.cardTitle}>How do I track my delivery?</Text>
      <Text style={styles.cardText}>Open the Orders tab to monitor status, delivery progress, and expected arrival time.</Text>
    </View>
    <View style={styles.card}>
      <Text style={styles.cardTitle}>Payment options</Text>
      <Text style={styles.cardText}>We accept credit cards, debit cards, and popular mobile wallets for fast checkout.</Text>
    </View>
    <View style={styles.card}>
      <Text style={styles.cardTitle}>Need more help?</Text>
      <Text style={styles.cardText}>Contact support at support@foodapp.com and we will assist within 24 hours.</Text>
    </View>
  </ScrollView>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background
  },
  content: {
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
    borderRadius: 22,
    padding: 20,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 7
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.text,
    marginBottom: 8
  },
  cardText: {
    color: colors.subtitle,
    lineHeight: 22
  }
});
