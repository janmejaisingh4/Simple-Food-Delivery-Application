import { NavigatorScreenParams } from "@react-navigation/native";
export type RestaurantMenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
};

export type Restaurant = {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  deliveryTime: string;
  priceRange: string;
  image: string;
  tags: string[];
  menu: RestaurantMenuItem[];
};

export type CartItem = RestaurantMenuItem & {
  quantity: number;
};

export type AuthState = {
  user: { name: string; email: string } | null;
  loading: boolean;
};

export type RootStackParamList = {
  Onboarding: undefined;
  Auth: undefined;
  Main: undefined;
};

export type AuthStackParamList = {
  Login: undefined;
  Signup: undefined;
};

export type TabParamList = {
  HomeTab: NavigatorScreenParams<HomeStackParamList> | undefined;
  Search: undefined;
  Orders: undefined;
  ProfileTab: NavigatorScreenParams<DrawerParamList> | undefined;
};

export type HomeStackParamList = {
  Home: undefined;
  RestaurantDetail: {
    id: string;
    name?: string;
    price?: string;
    image?: string;
    rating?: number;
    deliveryTime?: string;
  };
  Cart: undefined;
};

export type DrawerParamList = {
  Profile: undefined;
  MyOrders: undefined;
  Settings: undefined;
  Help: undefined;
};
