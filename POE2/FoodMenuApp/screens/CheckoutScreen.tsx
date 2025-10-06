import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image, FlatList } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useDishes } from "../context/DishContext";

export default function CheckoutScreen() {
  const navigation = useNavigation();
  const { selectedDishes, increaseQuantity, decreaseQuantity, clearSelection } = useDishes();

  const totalCost = selectedDishes.reduce(
    (sum, dish) => sum + dish.price * dish.quantity,
    0
  );

  return (
    <View style={styles.container}>
      <Image source={require("../img/logo.png")} style={styles.logo} />
      <View style={styles.headerRow}>
        <Text style={styles.headerText}>DISH</Text>
        <Text style={styles.headerText}>QUANTITY AND PRICE</Text>
      </View>

      <FlatList
        data={selectedDishes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.itemRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.dishName}>
                {item.name} (R{item.price})
              </Text>
              <Text style={styles.category}>{item.category}</Text>
            </View>

            <View style={styles.quantityContainer}>
              <TouchableOpacity style={styles.quantityButton} onPress={() => decreaseQuantity(item.id)}>
                <Text style={styles.quantityText}>−</Text>
              </TouchableOpacity>
              <Text style={styles.quantityCount}>{item.quantity}</Text>
              <TouchableOpacity style={styles.quantityButton} onPress={() => increaseQuantity(item.id)}>
                <Text style={styles.quantityText}>＋</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      <View style={styles.totalRow}>
        <Text style={styles.totalLabel}>TOTAL COST(R):</Text>
        <Text style={styles.totalAmount}>R{totalCost.toFixed(2)}</Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={() => navigation.goBack()}>
        <Text style={styles.buttonText}>BACK</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={clearSelection}>
        <Text style={styles.buttonText}>CLEAR SELECTION</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("DishList" as never)}>
        <Text style={styles.buttonText}>DISPLAY THE MENU</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff", alignItems: "center" },
  logo: { width: 100, height: 100, resizeMode: "contain", marginBottom: 10 },
  headerRow: { flexDirection: "row", justifyContent: "space-between", width: "100%", marginBottom: 10 },
  headerText: { fontWeight: "bold", fontSize: 16 },
  itemRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    paddingVertical: 10,
    width: "100%",
  },
  dishName: { fontSize: 15, fontWeight: "bold" },
  category: { fontSize: 13, color: "#666" },
  quantityContainer: { flexDirection: "row", alignItems: "center" },
  quantityButton: {
    backgroundColor: "#e6e6e6",
    borderRadius: 5,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  quantityText: { fontSize: 18, fontWeight: "bold" },
  quantityCount: { marginHorizontal: 8, fontSize: 16, fontWeight: "bold" },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginVertical: 20,
  },
  totalLabel: { fontSize: 16, fontWeight: "bold" },
  totalAmount: { fontSize: 16, fontWeight: "bold" },
  button: {
    backgroundColor: "#000",
    paddingVertical: 12,
    borderRadius: 30,
    width: "80%",
    marginVertical: 5,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    textAlign: "center",
    fontSize: 16,
  },
});
