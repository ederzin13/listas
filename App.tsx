import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import ScreenWrapper from "./wrappers/ScreenWrapper";
import Header from "./components/Header";
import List from "./components/List";

export default function App() {
  return (
    <ScreenWrapper>
      <List />
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
