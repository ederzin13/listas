import { StyleSheet, StatusBar } from "react-native";
import React from "react";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import Header from "../components/Header";

type ScreenWrapperProps = {
  children: React.ReactNode;
};

export default function ScreenWrapper({ children }: ScreenWrapperProps) {
  return (
    <SafeAreaProvider>
      <Header />
      <SafeAreaView style={styles.container}>{children}</SafeAreaView>
      <StatusBar barStyle="default" />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    // flex: 1,
    alignItems: "center",
  },
});
