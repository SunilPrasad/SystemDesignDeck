import { Stack } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { StyleSheet } from "react-native";

const headerOptions = {
  headerStyle: { backgroundColor: "#1a1a2e" },
  headerTintColor: "#fff",
  headerTitleStyle: { fontWeight: "700" as const },
};

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={styles.container}>
      <Stack
        screenOptions={headerOptions}
      >
        <Stack.Screen
          name="index"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="detail/[id]"
          options={{ title: "Concept Details" }}
        />
      </Stack>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
