import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../types/navigation";
import { AppButton } from "../../components/AppButton";
import { colors } from "../../constants/colors";

type Props = NativeStackScreenProps<RootStackParamList, "Onboarding">;

export const OnboardingScreen: React.FC<Props> = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <View style={styles.hero}>
        <View style={styles.badge}>Fast delivery</View>
        <Text style={styles.title}>Your favorite meals delivered fast.</Text>
        <Text style={styles.subtitle}>Discover local restaurants, browse menu items, and checkout in seconds.</Text>
      </View>
      <View style={styles.illustration}>
        <View style={styles.illustrationCircle} />
      </View>
      <AppButton
        label="Get Started"
        onPress={() => navigation.replace("Auth")}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
    padding: 24,
    backgroundColor: colors.background
  },
  hero: {
    marginTop: 32
  },
  badge: {
    alignSelf: "flex-start",
    backgroundColor: colors.accent,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 12,
    marginBottom: 18
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    color: colors.text,
    marginBottom: 16
  },
  subtitle: {
    fontSize: 16,
    color: colors.subtitle,
    lineHeight: 24
  },
  illustration: {
    alignItems: "center"
  },
  illustrationCircle: {
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: colors.primary,
    opacity: 0.14
  }
});
