import { View, Text, StyleSheet } from "react-native";
import React from "react";

export default function Header() {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>Motorcycles</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    width: "100%",
    backgroundColor: "#a62323",
    height: 80,
    justifyContent: "center",
    paddingLeft: 22,
  },

  title: {
    color: "#fff",
    fontSize: 25,
    fontWeight: "bold",
    marginTop: 24,
  },
});
