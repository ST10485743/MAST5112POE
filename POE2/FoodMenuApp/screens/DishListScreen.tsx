import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useDishes } from "../context/DishContext";

export default function DishListScreen() {
  const navigation = useNavigation();
  const { dishes, addDish, selectedDishes } = useDishes();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>DISHES</Text>
        <TouchableOpacity style={styles.filterButton}>
          <Text>Filter 🔽</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={dishes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.dishRow}>
            <View>
              <Text style={styles.dishName}>
                {item.name} (R{item.price})
              </Text>
              <Text style={styles.category}>{item.category}</Text>
            </View>
            <TouchableOpacity onPress={() => addDish(item)}>
              <Text style={styles.plus}>＋</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      <Text style={styles.totalText}>
        Total Number of Items: {selectedDishes.length}
      </Text>

      <TouchableOpacity style={styles.button} onPress={() => navigation.goBack()}>
        <Text style={styles.buttonText}>HOME</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("DishDetails" as never)}
      >
        <Text style={styles.buttonText}>ITEMS SELECTED</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  header: { flexDirection: "row", justifyContent: "space-between", marginBottom: 10 },
  title: { fontSize: 24, fontWeight: "bold" },
  filterButton: { backgroundColor: "#d9d9d9", padding: 10, borderRadius: 5 },
  dishRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  dishName: { fontSize: 16, fontWeight: "bold" },
  category: { color: "#555" },
  plus: { fontSize: 24, color: "#000" },
  totalText: { fontSize: 16, fontWeight: "bold", marginVertical: 10, textAlign: "center" },
  button: { backgroundColor: "#000", paddingVertical: 12, borderRadius: 30, marginVertical: 5 },
  buttonText: { color: "#fff", textAlign: "center", fontWeight: "bold", fontSize: 16 },
});
