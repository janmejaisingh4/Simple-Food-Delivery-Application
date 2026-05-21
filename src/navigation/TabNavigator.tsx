import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { HomeStack } from "./HomeStack";
import { SearchScreen } from "../screens/home/SearchScreen";
import { OrdersScreen } from "../screens/orders/OrdersScreen";
import { ProfileDrawerNavigator } from "./DrawerNavigator";
import { useCart } from "../hooks/useCart";
import { colors } from "../constants/colors";
import { TabParamList } from "../types/navigation";
import { RouteProp } from "@react-navigation/native";

const Tab = createBottomTabNavigator<TabParamList>();

const getHomeTabStyle = (route: RouteProp<TabParamList, "HomeTab"> | undefined) => {
  const routeName = route?.state?.routes[route.state.index]?.name;
  if (routeName === "RestaurantDetail" || routeName === "Cart") {
    return { display: "none" };
  }
  return undefined;
};

export const TabNavigator = () => {
  const { totalItems } = useCart();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.subtitle,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          height: 64,
          paddingBottom: 8,
          paddingTop: 8,
          position: "absolute",
          left: 12,
          right: 12,
          borderRadius: 24,
          margin: 8,
          elevation: 4
        },
        tabBarIcon: ({ color, size }) => {
          if (route.name === "HomeTab") {
            return <Ionicons name="home" size={size} color={color} />;
          }
          if (route.name === "Search") {
            return <Ionicons name="search" size={size} color={color} />;
          }
          if (route.name === "Orders") {
            return <Ionicons name="receipt" size={size} color={color} />;
          }
          return <MaterialIcons name="person-outline" size={size} color={color} />;
        }
      })}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeStack}
        options={({ route }) => ({
          title: "Home",
          tabBarStyle: getHomeTabStyle(route)
        })}
      />
      <Tab.Screen name="Search" component={SearchScreen} options={{ title: "Search" }} />
      <Tab.Screen
        name="Orders"
        component={OrdersScreen}
        options={{
          title: "Orders",
          tabBarBadge: totalItems > 0 ? totalItems : undefined,
          tabBarBadgeStyle: {
            backgroundColor: colors.primary,
            color: "white"
          }
        }}
      />
      <Tab.Screen name="ProfileTab" component={ProfileDrawerNavigator} options={{ title: "Profile" }} />
    </Tab.Navigator>
  );
};
