import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { Image } from "expo-image";
import { concepts } from "../../data/concepts";

const DIFFICULTY_COLORS = {
  Beginner: "#4CAF50",
  Intermediate: "#FF9800",
  Advanced: "#F44336",
} as const;

export default function DetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const concept = concepts.find((c) => c.id === id);

  if (!concept) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Concept not found.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Image
        source={{ uri: concept.imageUrl }}
        style={styles.image}
        contentFit="cover"
        transition={300}
      />
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>{concept.title}</Text>
          <View
            style={[
              styles.badge,
              { backgroundColor: DIFFICULTY_COLORS[concept.difficulty] },
            ]}
          >
            <Text style={styles.badgeText}>{concept.difficulty}</Text>
          </View>
        </View>
        <Text style={styles.summary}>{concept.summary}</Text>
        <View style={styles.divider} />
        <Text style={styles.details}>{concept.details}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f0f23",
  },
  image: {
    width: "100%",
    height: 220,
  },
  content: {
    padding: 24,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 12,
    marginBottom: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#fff",
    flex: 1,
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 12,
    marginTop: 4,
  },
  badgeText: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "600",
  },
  summary: {
    fontSize: 16,
    lineHeight: 24,
    color: "#ccc",
    marginBottom: 16,
  },
  divider: {
    height: 1,
    backgroundColor: "#333",
    marginBottom: 16,
  },
  details: {
    fontSize: 15,
    lineHeight: 24,
    color: "#bbb",
    marginBottom: 40,
  },
  errorText: {
    color: "#F44336",
    fontSize: 18,
    textAlign: "center",
    marginTop: 40,
  },
});
