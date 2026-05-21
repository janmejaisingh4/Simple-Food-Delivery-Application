import React from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { colors } from "../../constants/colors";

const orders = [
  { id: "o1", name: "Taco Moto", items: 3, status: "Preparing", total: 31.5 },
  { id: "o2", name: "Basil & Spice", items: 2, status: "Delivered", total: 28.0 },
  { id: "o3", name: "Sushi Corner", items: 4, status: "On the way", total: 54.2 }
];

export const OrdersScreen = () => (
  <View style={styles.container}>
    <Text style={styles.title}>Your Orders</Text>
    <Text style={styles.subtitle}>Track deliveries and review your recent meals.</Text>
    <FlatList
      data={orders}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <View>
            <Text style={styles.orderTitle}>{item.name}</Text>
            <Text style={styles.orderSubtitle}>{item.items} items • ${item.total.toFixed(2)}</Text>
          </View>
          <View style={styles.statusBadge}>
            <Text style={styles.statusText}>{item.status}</Text>
          </View>
        </View>
      )}
    />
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
    marginBottom: 4
  },
  subtitle: {
    color: colors.subtitle,
    marginBottom: 18
  },
  list: {
    paddingBottom: 24
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 18,
    padding: 18,
    marginBottom: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 4
  },
  orderTitle: {
    fontWeight: "700",
    color: colors.text,
    fontSize: 16
  },
  orderSubtitle: {
    color: colors.subtitle,
    marginTop: 6
  },
  statusBadge: {
    backgroundColor: colors.accent,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 14
  },
  statusText: {
    color: "white",
    fontWeight: "700"
  }
});
