import React, { useMemo } from "react";
import { Alert, FlatList, Image, StyleSheet, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { HomeStackParamList, Restaurant } from "../../types/navigation";
import { restaurants } from "../../data/restaurants";
import { AppButton } from "../../components/AppButton";
import { FoodCard } from "../../components/FoodCard";
import { useCart } from "../../hooks/useCart";
import { colors } from "../../constants/colors";

type Props = NativeStackScreenProps<HomeStackParamList, "RestaurantDetail">;

export const RestaurantDetailScreen: React.FC<Props> = ({ route, navigation }) => {
  const restaurant = useMemo<Restaurant | undefined>(() => {
    return (
      restaurants.find((item) => item.id === route.params.id) ||
      (route.params.name
        ? {
            id: route.params.id,
            name: route.params.name,
            cuisine: "Fresh taste",
            rating: route.params.rating || 4.5,
            deliveryTime: route.params.deliveryTime || "30 min",
            priceRange: route.params.price || "$$",
            image: route.params.image || "https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=900&q=80",
            tags: ["Chef Special"],
            menu: []
          }
        : undefined)
    );
  }, [route.params.id, route.params.image, route.params.name, route.params.price, route.params.rating, route.params.deliveryTime]);

  const { addToCart } = useCart();

  if (!restaurant) {
    return (
      <View style={styles.emptyState}>
        <Text style={styles.title}>Restaurant not found</Text>
        <Text style={styles.subtitle}>Try going back and selecting another option.</Text>
      </View>
    );
  }

  const handleAdd = (item: any) => {
    addToCart(item);
    Alert.alert("Added to cart", `${item.name} has been added to your cart.`);
  };

  return (
    <View style={styles.container}>
      <Image source={{ uri: restaurant.image }} style={styles.image} />
      <View style={styles.topInfo}>
        <Text style={styles.name}>{restaurant.name}</Text>
        <Text style={styles.meta}>{restaurant.cuisine}</Text>
        <View style={styles.row}>
          <Text style={styles.tag}>{restaurant.rating.toFixed(1)} ★</Text>
          <Text style={styles.tag}>{restaurant.deliveryTime}</Text>
          <Text style={styles.tag}>{restaurant.priceRange}</Text>
        </View>
      </View>
      <Text style={styles.menuTitle}>Menu</Text>
      <FlatList
        data={restaurant.menu}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.menuList}
        renderItem={({ item }) => <FoodCard item={item} onAdd={() => handleAdd(item)} />}
      />
      <View style={styles.checkoutContainer}>
        <AppButton label="View Cart" onPress={() => navigation.navigate("Cart")} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background
  },
  image: {
    width: "100%",
    height: 240
  },
  topInfo: {
    padding: 20,
    backgroundColor: colors.surface,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    marginBottom: 12
  },
  name: {
    fontSize: 26,
    fontWeight: "800",
    color: colors.text,
    marginBottom: 6
  },
  meta: {
    color: colors.subtitle,
    marginBottom: 12
  },
  row: {
    flexDirection: "row"
  },
  tag: {
    backgroundColor: colors.background,
    color: colors.text,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 16,
    overflow: "hidden",
    fontSize: 12,
    marginRight: 10
  },
  menuTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: colors.text,
    marginLeft: 20,
    marginBottom: 12
  },
  menuList: {
    paddingHorizontal: 16,
    paddingBottom: 110
  },
  checkoutContainer: {
    position: "absolute",
    bottom: 16,
    left: 16,
    right: 16
  },
  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.background,
    padding: 20
  }
});
