import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../App";
import { useNavigation } from "@react-navigation/native";

type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, "Home">;

export default function HomeScreen() {
  const navigation = useNavigation<HomeScreenNavigationProp>();

  return (
    <View style={styles.container}>
      <Image
        source={require("../img/logo.png")} // add your logo image here
        style={styles.logo}
      />
      <Text style={styles.title}>Types of courses:</Text>

      <View style={styles.section}>
        <Text style={styles.heading}>Starters</Text>
        <Text>A light snack to start off your dining.</Text>

        <Text style={styles.heading}>Specials</Text>
        <Text>A full dinner to keep you full.</Text>

        <Text style={styles.heading}>Desserts</Text>
        <Text>A delicacy to put a close on that dinner.</Text>
      </View>

      <View style={styles.table}>
        <Text style={styles.tableTitle}>Average cost of the Dishes:</Text>
        <View style={styles.row}>
          <Text>Starters</Text>
          <Text>R75.00</Text>
        </View>
        <View style={styles.row}>
          <Text>Specials</Text>
          <Text>R200.00</Text>
        </View>
        <View style={styles.row}>
          <Text>Desserts</Text>
          <Text>R60.00</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("DishList")}>
        <Text style={styles.buttonText}>DISH LIST</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    padding: 20,
    backgroundColor: "#fff",
  },
  logo: {
    width: 100,
    height: 100,
    resizeMode: "contain",
    marginVertical: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
  },
  section: {
    marginBottom: 20,
  },
  heading: {
    fontWeight: "bold",
    marginTop: 10,
  },
  table: {
    backgroundColor: "#e6e6e6",
    width: "90%",
    padding: 10,
    borderRadius: 8,
    marginBottom: 30,
  },
  tableTitle: {
    fontWeight: "bold",
    marginBottom: 10,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 5,
  },
  button: {
    backgroundColor: "#000",
    paddingVertical: 15,
    paddingHorizontal: 50,
    borderRadius: 30,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});
