import React, { useMemo, useState } from "react";
import { FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { restaurants } from "../../data/restaurants";
import { colors } from "../../constants/colors";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { TabParamList } from "../../types/navigation";
import { BottomTabNavigationProp } from "@react-navigation/bottom-tabs";

const searchTargets = restaurants;

type SearchNavigationProp = BottomTabNavigationProp<TabParamList, "Search">;

export const SearchScreen = () => {
  const [query, setQuery] = useState("");
  const navigation = useNavigation<SearchNavigationProp>();

  const filtered = useMemo(
    () =>
      searchTargets.filter((restaurant) =>
        restaurant.name.toLowerCase().includes(query.toLowerCase()) ||
        restaurant.cuisine.toLowerCase().includes(query.toLowerCase())
      ),
    [query]
  );

  return (
    <View style={styles.container}>
      <View style={styles.searchBox}>
        <Ionicons name="search" size={20} color={colors.muted} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search restaurants, cuisine..."
          placeholderTextColor={colors.muted}
          value={query}
          onChangeText={setQuery}
        />
      </View>
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<Text style={styles.empty}>No results found.</Text>}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.resultCard}
            activeOpacity={0.8}
            onPress={() =>
              navigation.navigate("HomeTab", {
                screen: "RestaurantDetail",
                params: {
                  id: item.id,
                  name: item.name,
                  image: item.image,
                  rating: item.rating,
                  deliveryTime: item.deliveryTime,
                  price: item.priceRange
                }
              })
            }
          >
            <Text style={styles.restaurantName}>{item.name}</Text>
            <Text style={styles.restaurantMeta}>{item.cuisine}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 16
  },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    backgroundColor: colors.surface,
    borderRadius: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.border
  },
  searchInput: {
    marginLeft: 10,
    flex: 1,
    color: colors.text
  },
  list: {
    paddingBottom: 24
  },
  resultCard: {
    backgroundColor: colors.surface,
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 4
  },
  restaurantName: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.text,
    marginBottom: 6
  },
  restaurantMeta: {
    color: colors.subtitle
  },
  empty: {
    textAlign: "center",
    color: colors.subtitle,
    marginTop: 32
  }
});
