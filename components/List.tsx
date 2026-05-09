import { View, Text, StyleSheet, FlatList } from "react-native";
import React from "react";
import { MOTORCYCLES } from "../mocks/motorcycles";

let data = MOTORCYCLES;

export default function List() {
  return (
    <FlatList
      data={data}
      renderItem={({ item }) => (
        <View style={style.container}>
          <Text style={style.brand}>{item.brand}</Text>
          <Text>{item.category}</Text>
          <Text>{item.model}</Text>
          <Text>{item.year}</Text>
        </View>
      )}
    ></FlatList>
  );
}

const style = StyleSheet.create({
  container: {
    height: "auto",
    width: 300,
    backgroundColor: "#f0f0f0",
    marginBottom: 20,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 20,
  },

  brand: {
    fontSize: 18,
    fontWeight: "bold",
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
    marginBottom: 10,
  },
});
