import * as Linking from "expo-linking";
import { LinkingOptions } from "@react-navigation/native";
import { RootStackParamList } from "../types/navigation";

const prefixes = [Linking.createURL("/"), "foodapp://"];

export const linking: LinkingOptions<RootStackParamList> = {
  prefixes,
  config: {
    screens: {
      Onboarding: "onboarding",
      Auth: {
        screens: {
          Login: "login",
          Signup: "signup"
        }
      },
      Main: {
        screens: {
          HomeTab: {
            screens: {
              RestaurantDetail: "restaurant/:id"
            }
          },
          Search: "search",
          Orders: "orders",
          ProfileTab: {
            screens: {
              Profile: "profile"
            }
          }
        }
      }
    }
  }
};
