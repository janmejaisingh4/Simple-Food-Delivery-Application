import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { RestaurantMenuItem } from "../types/navigation";
import { colors } from "../constants/colors";

type FoodCardProps = {
  item: RestaurantMenuItem;
  onAdd: () => void;
};

export const FoodCard: React.FC<FoodCardProps> = ({ item, onAdd }) => (
  <View style={styles.card}>
    <Image source={{ uri: item.image }} style={styles.image} />
    <View style={styles.content}>
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.description}>{item.description}</Text>
      <View style={styles.footer}>
        <Text style={styles.price}>${item.price.toFixed(2)}</Text>
        <TouchableOpacity style={styles.addButton} onPress={onAdd} activeOpacity={0.8}>
          <Text style={styles.addText}>Add</Text>
        </TouchableOpacity>
      </View>
    </View>
  </View>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 18,
    flexDirection: "row",
    overflow: "hidden",
    marginBottom: 14,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 4
  },
  image: {
    width: 110,
    height: 110
  },
  content: {
    flex: 1,
    padding: 12,
    justifyContent: "space-between"
  },
  name: {
    color: colors.text,
    fontWeight: "700",
    fontSize: 15
  },
  description: {
    color: colors.subtitle,
    marginVertical: 6,
    fontSize: 13
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  price: {
    color: colors.primary,
    fontWeight: "700"
  },
  addButton: {
    backgroundColor: colors.accent,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 14
  },
  addText: {
    color: "white",
    fontWeight: "700"
  }
});
