import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "./screens/HomeScreen";
import DishListScreen from "./screens/DishListScreen";
import DishDetailsScreen from "./screens/DishDetailsScreen";
import CheckoutScreen from "./screens/CheckoutScreen";
import { DishProvider } from "./context/DishContext";

export type RootStackParamList = {
  Home: undefined;
  DishList: undefined;
  DishDetails: undefined;
  Checkout: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <DishProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Home">
          <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
          <Stack.Screen name="DishList" component={DishListScreen} options={{ title: "Dishes" }} />
          <Stack.Screen name="DishDetails" component={DishDetailsScreen} options={{ title: "Items Selected" }} />
          <Stack.Screen name="Checkout" component={CheckoutScreen} options={{ title: "Checkout" }} />
        </Stack.Navigator>
      </NavigationContainer>
    </DishProvider>
  );
}
