import React from "react";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { HomeStackParamList } from "../../types/navigation";
import { useCart } from "../../hooks/useCart";
import { colors } from "../../constants/colors";

type Props = NativeStackScreenProps<HomeStackParamList, "Cart">;

export const CartScreen: React.FC<Props> = ({ navigation }) => {
  const { cart, totalAmount, removeFromCart, clearCart } = useCart();

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.header}>Your Cart</Text>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.link}>Continue browsing</Text>
        </TouchableOpacity>
      </View>
      {cart.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyTitle}>Your cart is empty.</Text>
          <Text style={styles.emptySubtitle}>Add delicious items from the restaurant menu.</Text>
        </View>
      ) : (
        <>
          <FlatList
            data={cart}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.list}
            renderItem={({ item }) => (
              <View style={styles.card}>
                <View>
                  <Text style={styles.itemTitle}>{item.name}</Text>
                  <Text style={styles.itemSubtitle}>{item.quantity} x ${item.price.toFixed(2)}</Text>
                </View>
                <TouchableOpacity onPress={() => removeFromCart(item.id)}>
                  <Text style={styles.remove}>Remove</Text>
                </TouchableOpacity>
              </View>
            )}
          />
          <View style={styles.summaryCard}>
            <Text style={styles.summaryText}>Total</Text>
            <Text style={styles.summaryValue}>${totalAmount.toFixed(2)}</Text>
          </View>
          <TouchableOpacity style={styles.checkoutButton} activeOpacity={0.85}>
            <Text style={styles.checkoutText}>Checkout</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.clearButton} onPress={clearCart} activeOpacity={0.85}>
            <Text style={styles.clearText}>Clear Cart</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 16
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20
  },
  header: {
    fontSize: 28,
    fontWeight: "800",
    color: colors.text
  },
  link: {
    color: colors.primary,
    fontWeight: "700"
  },
  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: colors.text,
    marginBottom: 8
  },
  emptySubtitle: {
    color: colors.subtitle,
    textAlign: "center",
    paddingHorizontal: 16
  },
  list: {
    paddingBottom: 16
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
    shadowRadius: 16,
    elevation: 4
  },
  itemTitle: {
    fontWeight: "700",
    color: colors.text
  },
  itemSubtitle: {
    color: colors.subtitle,
    marginTop: 4
  },
  remove: {
    color: colors.danger,
    fontWeight: "700"
  },
  summaryCard: {
    backgroundColor: colors.surface,
    borderRadius: 18,
    padding: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 8,
    marginBottom: 12
  },
  summaryText: {
    color: colors.subtitle,
    fontSize: 16
  },
  summaryValue: {
    color: colors.text,
    fontWeight: "800",
    fontSize: 18
  },
  checkoutButton: {
    backgroundColor: colors.primary,
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: "center"
  },
  checkoutText: {
    color: "#fff",
    fontWeight: "700"
  },
  clearButton: {
    marginTop: 12,
    backgroundColor: colors.surface,
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.border
  },
  clearText: {
    color: colors.text,
    fontWeight: "700"
  }
});
