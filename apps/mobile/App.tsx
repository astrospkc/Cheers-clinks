import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import { APP_NAME } from "@repo/shared";

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{APP_NAME} — Mobile</Text>
      <Text style={styles.subtitle}>
        React Native Expo inside a Turborepo monorepo.
      </Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: "#4b5563",
    textAlign: "center",
  },
});
