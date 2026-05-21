import React from "react";
import { createDrawerNavigator, DrawerContentScrollView, DrawerItemList, DrawerItem } from "@react-navigation/drawer";
import { ProfileScreen } from "../screens/profile/ProfileScreen";
import { MyOrdersScreen } from "../screens/profile/MyOrdersScreen";
import { SettingsScreen } from "../screens/settings/SettingsScreen";
import { HelpScreen } from "../screens/settings/HelpScreen";
import { useAuth } from "../hooks/useAuth";
import { DrawerParamList } from "../types/navigation";
import { Text, View, StyleSheet } from "react-native";
import { colors } from "../constants/colors";

const Drawer = createDrawerNavigator<DrawerParamList>();

const CustomDrawerContent = (props: any) => {
  const { signOut, user } = useAuth();

  return (
    <DrawerContentScrollView {...props} contentContainerStyle={styles.drawerContainer}>
      <View style={styles.profileContainer}>
        <View style={styles.avatar} />
        <Text style={styles.profileName}>{user?.name ?? "Food Lover"}</Text>
        <Text style={styles.profileEmail}>{user?.email ?? "hello@foodapp.com"}</Text>
      </View>
      <DrawerItemList {...props} />
      <DrawerItem
        label="Logout"
        inactiveTintColor={colors.danger}
        onPress={async () => await signOut()}
      />
    </DrawerContentScrollView>
  );
};

export const ProfileDrawerNavigator = () => (
  <Drawer.Navigator
    drawerContent={(props) => <CustomDrawerContent {...props} />}
    screenOptions={{ headerShown: false, drawerActiveTintColor: colors.primary }}
  >
    <Drawer.Screen name="Profile" component={ProfileScreen} />
    <Drawer.Screen name="MyOrders" component={MyOrdersScreen} options={{ title: "My Orders" }} />
    <Drawer.Screen name="Settings" component={SettingsScreen} />
    <Drawer.Screen name="Help" component={HelpScreen} />
  </Drawer.Navigator>
);

const styles = StyleSheet.create({
  drawerContainer: {
    flex: 1,
    paddingTop: 24
  },
  profileContainer: {
    alignItems: "center",
    marginBottom: 16,
    paddingHorizontal: 16,
    paddingBottom: 12
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.primary,
    marginBottom: 12
  },
  profileName: {
    color: colors.text,
    fontSize: 18,
    fontWeight: "700"
  },
  profileEmail: {
    color: colors.subtitle,
    fontSize: 13,
    marginTop: 4
  }
});
