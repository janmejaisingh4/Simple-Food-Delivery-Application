# Food Delivery App

A production-style React Native food delivery prototype built with Expo. The app demonstrates nested navigators, authentication state persistence, deep linking, responsive UI, and modern mobile UX patterns.

## Features

- Onboarding flow with `navigation.replace()`
- Login and signup authentication flow
- AsyncStorage persistence for auth state
- Bottom tabs with custom styling and iconography
- Nested restaurant stack inside Home tab
- Drawer navigation accessible from the Profile tab
- Deep linking support via `foodapp://restaurant/:id`
- Cart flow, badge count, and checkout experience
- Smooth transitions, reusable components, and clean architecture

## Tech Stack

- React Native with Expo
- React Navigation v7
- React Native Screens
- React Native Safe Area Context
- React Native Gesture Handler
- React Native Reanimated
- AsyncStorage
- Expo Vector Icons
- React Context API
- Expo Linking
- TypeScript

## Installation

1. Open a terminal in the project folder.
2. Install dependencies:

```bash
npm install
```

3. Start the Expo development server:

```bash
npm start
```

4. Run on your simulator or device using the Expo Dev Tools.

## Navigation Structure

- `RootNavigator`
  - `Onboarding` screen
  - `AuthNavigator`
    - `Login` screen
    - `Signup` screen
  - `TabNavigator`
    - `HomeTab` (`HomeStack`)
      - `Home` screen
      - `RestaurantDetail` screen
      - `Cart` screen
    - `Search` screen
    - `Orders` screen
    - `ProfileTab` (`ProfileDrawerNavigator`)
      - `Profile` screen
      - `My Orders` screen
      - `Settings` screen
      - `Help` screen

## Deep Linking

Deep linking is configured in `src/navigation/linking.ts`.

Supported example:

```bash
foodapp://restaurant/123
```

This opens the `RestaurantDetail` screen for the restaurant with ID `123`.

## Folder Structure

```
src/
  navigation/
  screens/
    auth/
    onboarding/
    home/
    cart/
    orders/
    profile/
    settings/
  components/
  context/
  hooks/
  constants/
  data/
  types/
```

## Assumptions

- Onboarding is shown for unauthenticated users.
- Successful login creates a simple user session and persists to AsyncStorage.
- Restaurant data is mocked locally.
- Logout clears auth state and returns to the login flow.

## Demo Instructions

1. Launch the app.
2. Complete onboarding, then login.
3. Browse restaurants in the Home tab.
4. Open a restaurant, add menu items to the cart, and navigate to checkout.
5. Use the Search tab to navigate to a restaurant detail screen programmatically.
6. Open the Profile tab and access the drawer.
7. Tap Logout to reset auth state.
8. Deep link with Expo: `foodapp://restaurant/123`.
