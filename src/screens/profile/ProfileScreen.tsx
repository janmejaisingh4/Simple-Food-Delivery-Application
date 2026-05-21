import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useAuth } from "../../hooks/useAuth";
import { colors } from "../../constants/colors";
import { DrawerActions, useNavigation } from "@react-navigation/native";
import { DrawerNavigationProp } from "@react-navigation/drawer";
import { DrawerParamList } from "../../types/navigation";

type ProfileNavigationProp = DrawerNavigationProp<DrawerParamList, "Profile">;

export const ProfileScreen = () => {
  const { user, signOut } = useAuth();
  const navigation = useNavigation<ProfileNavigationProp>();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Profile</Text>
        <TouchableOpacity onPress={() => navigation.dispatch(DrawerActions.openDrawer())}>
          <Text style={styles.drawerLink}>Menu</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.card}>
        <View style={styles.avatar} />
        <Text style={styles.name}>{user?.name ?? "Food Lover"}</Text>
        <Text style={styles.email}>{user?.email ?? "hello@foodapp.com"}</Text>
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick actions</Text>
        <TouchableOpacity style={styles.actionButton} onPress={() => navigation.navigate("MyOrders") }>
          <Text style={styles.actionText}>View My Orders</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton} onPress={() => navigation.navigate("Settings") }>
          <Text style={styles.actionText}>Open Settings</Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity style={styles.logoutButton} onPress={() => signOut()}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 16,
    paddingTop: 24
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 18
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: colors.text
  },
  drawerLink: {
    color: colors.primary,
    fontWeight: "700"
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 24,
    padding: 24,
    alignItems: "center",
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 8
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: colors.primary,
    marginBottom: 16
  },
  name: {
    fontSize: 20,
    fontWeight: "800",
    color: colors.text
  },
  email: {
    color: colors.subtitle,
    marginTop: 6
  },
  section: {
    marginTop: 16
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 12,
    color: colors.text
  },
  actionButton: {
    backgroundColor: colors.surface,
    padding: 16,
    borderRadius: 18,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 4
  },
  actionText: {
    color: colors.text,
    fontWeight: "700"
  },
  logoutButton: {
    marginTop: 22,
    padding: 16,
    borderRadius: 18,
    backgroundColor: colors.danger,
    alignItems: "center"
  },
  logoutText: {
    color: "white",
    fontWeight: "700"
  }
});
