import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Restaurant } from "../types/navigation";
import { colors } from "../constants/colors";

type RestaurantCardProps = {
  item: Restaurant;
  onPress: () => void;
};

export const RestaurantCard: React.FC<RestaurantCardProps> = ({ item, onPress }) => (
  <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
    <Image source={{ uri: item.image }} style={styles.image} />
    <View style={styles.info}>
      <Text style={styles.title}>{item.name}</Text>
      <Text style={styles.subtitle}>{item.cuisine}</Text>
      <View style={styles.metaRow}>
        <Text style={styles.meta}>{item.rating.toFixed(1)} ★</Text>
        <Text style={styles.meta}>{item.deliveryTime}</Text>
        <Text style={styles.meta}>{item.priceRange}</Text>
      </View>
    </View>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 20,
    overflow: "hidden",
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 6
  },
  image: {
    width: "100%",
    height: 170
  },
  info: {
    padding: 16
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.text,
    marginBottom: 6
  },
  subtitle: {
    color: colors.subtitle,
    marginBottom: 12
  },
  metaRow: {
    flexDirection: "row",
    justifyContent: "space-between"
  },
  meta: {
    color: colors.muted,
    fontSize: 13
  }
});
