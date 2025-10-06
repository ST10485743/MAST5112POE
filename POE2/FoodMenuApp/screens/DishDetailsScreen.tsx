import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image, FlatList } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useDishes } from "../context/DishContext";

export default function DishDetailsScreen() {
  const navigation = useNavigation();
  const { selectedDishes } = useDishes();

  return (
    <View style={styles.container}>
      <Image source={require("../img/logo.png")} style={styles.logo} />
      <Text style={styles.title}>LIST OF DISHES</Text>

      <FlatList
        data={selectedDishes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.dishContainer}>
            <Text style={styles.dishName}>
              {item.name} (R{item.price.toFixed(2)})
            </Text>
            <Text style={styles.description}>{item.category}</Text>
          </View>
        )}
      />

      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("Checkout" as never)}>
        <Text style={styles.buttonText}>PROCEED TO CHECKOUT</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("Home" as never)}>
        <Text style={styles.buttonText}>HOME</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", backgroundColor: "#fff", padding: 20 },
  logo: { width: 100, height: 100, resizeMode: "contain", marginVertical: 10 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 20 },
  dishContainer: { marginBottom: 15, paddingHorizontal: 10 },
  dishName: { fontSize: 16, fontWeight: "bold" },
  description: { fontSize: 14, color: "#555" },
  button: {
    backgroundColor: "#000",
    paddingVertical: 15,
    paddingHorizontal: 60,
    borderRadius: 30,
    marginTop: 10,
  },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});
