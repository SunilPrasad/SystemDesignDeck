import React, { useCallback, useState } from "react";
import { StyleSheet, View } from "react-native";
import { useRouter } from "expo-router";
import SwipeCard from "../components/SwipeCard";
import { concepts } from "../data/concepts";

export default function HomeScreen() {
  const router = useRouter();
  const [activeIndex, setActiveIndex] = useState(0);

  const handleSwipe = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % concepts.length);
  }, []);

  const handlePress = useCallback(
    (id: string) => {
      router.push(`/detail/${id}`);
    },
    [router]
  );

  // Keep two cards: current (on top) and next (behind) for smooth reveal
  const currentConcept = concepts[activeIndex];
  const nextConcept = concepts[(activeIndex + 1) % concepts.length];

  return (
    <View style={styles.container}>
      {/* Next card sits behind */}
      <View style={styles.cardWrapper} pointerEvents="none">
        <SwipeCard concept={nextConcept} />
      </View>
      {/* Current card on top, swipeable */}
      <View style={styles.cardWrapper}>
        <SwipeCard
          key={activeIndex}
          concept={currentConcept}
          onSwipeUp={handleSwipe}
          onPress={() => handlePress(currentConcept.id)}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f0f23",
  },
  cardWrapper: {
    ...StyleSheet.absoluteFillObject,
  },
});
