import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { HomeScreen } from "../screens/home/HomeScreen";
import { RestaurantDetailScreen } from "../screens/home/RestaurantDetailScreen";
import { CartScreen } from "../screens/cart/CartScreen";
import { HomeStackParamList } from "../types/navigation";
import { colors } from "../constants/colors";

const Stack = createNativeStackNavigator<HomeStackParamList>();

export const HomeStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerStyle: { backgroundColor: colors.primary },
      headerTintColor: "white",
      contentStyle: { backgroundColor: colors.background }
    }}
  >
    <Stack.Screen
      name="Home"
      component={HomeScreen}
      options={{ title: "Explore Restaurants" }}
    />
    <Stack.Screen
      name="RestaurantDetail"
      component={RestaurantDetailScreen}
      options={({ route }) => ({
        title: route.params?.name || "Restaurant",
        headerBackTitle: "Back",
        headerStyle: { backgroundColor: colors.primary }
      })}
    />
    <Stack.Screen
      name="Cart"
      component={CartScreen}
      options={{ title: "Cart", headerBackTitle: "Back" }}
    />
  </Stack.Navigator>
);
