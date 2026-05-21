import React from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { CompositeNavigationProp, useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { BottomTabNavigationProp } from "@react-navigation/bottom-tabs";
import { HomeStackParamList, TabParamList } from "../../types/navigation";
import { RestaurantCard } from "../../components/RestaurantCard";
import { restaurants } from "../../data/restaurants";
import { colors } from "../../constants/colors";
import { AppButton } from "../../components/AppButton";

type HomeNavigationProp = CompositeNavigationProp<
  NativeStackNavigationProp<HomeStackParamList, "Home">,
  BottomTabNavigationProp<TabParamList, "HomeTab">
>;

export const HomeScreen: React.FC = () => {
  const navigation = useNavigation<HomeNavigationProp>();
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Nearby Restaurants</Text>
        <Text style={styles.subtitle}>Fresh flavors delivered your way.</Text>
      </View>
      <FlatList
        data={restaurants}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <RestaurantCard
            item={item}
            onPress={() =>
              navigation.navigate("RestaurantDetail", {
                id: item.id,
                name: item.name,
                image: item.image,
                price: item.priceRange,
                rating: item.rating,
                deliveryTime: item.deliveryTime
              })
            }
          />
        )}
        ListHeaderComponent={
          <AppButton
            label="Search restaurants"
            onPress={() => navigation.navigate("Search")}
            style={styles.searchButton}
          />
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 16,
    paddingTop: 16
  },
  header: {
    marginBottom: 16
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: colors.text,
    marginBottom: 8
  },
  subtitle: {
    color: colors.subtitle,
    fontSize: 16
  },
  list: {
    paddingBottom: 24
  },
  searchButton: {
    marginBottom: 16
  }
});
