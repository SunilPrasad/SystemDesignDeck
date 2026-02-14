import React from "react";
import { Dimensions, StyleSheet, Text, View } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { Image } from "expo-image";
import { Concept } from "../types";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");
const SWIPE_THRESHOLD = SCREEN_HEIGHT * 0.15;

const DIFFICULTY_COLORS: Record<Concept["difficulty"], string> = {
  Beginner: "#4CAF50",
  Intermediate: "#FF9800",
  Advanced: "#F44336",
};

interface SwipeCardProps {
  concept: Concept;
  onSwipeUp?: () => void;
  onPress?: () => void;
}

export default function SwipeCard({
  concept,
  onSwipeUp,
  onPress,
}: SwipeCardProps) {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);

  const pan = Gesture.Pan()
    .onUpdate((event) => {
      translateY.value = event.translationY;
      translateX.value = event.translationX * 0.15;
    })
    .onEnd(() => {
      if (translateY.value < -SWIPE_THRESHOLD) {
        translateY.value = withTiming(
          -SCREEN_HEIGHT * 1.5,
          { duration: 300 },
          () => {
            if (onSwipeUp) {
              runOnJS(onSwipeUp)();
            }
          }
        );
        translateX.value = withTiming(0, { duration: 300 });
      } else {
        translateY.value = withSpring(0, { damping: 15, stiffness: 150 });
        translateX.value = withSpring(0, { damping: 15, stiffness: 150 });
      }
    });

  const tap = Gesture.Tap().onEnd(() => {
    if (onPress) {
      runOnJS(onPress)();
    }
  });

  const composed = Gesture.Race(pan, tap);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
      ],
    };
  });

  return (
    <GestureDetector gesture={composed}>
      <Animated.View style={[styles.card, animatedStyle]}>
        <Image
          source={{ uri: concept.imageUrl }}
          style={styles.image}
          contentFit="cover"
          transition={200}
        />
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.title} numberOfLines={2}>
              {concept.title}
            </Text>
            <View
              style={[
                styles.badge,
                { backgroundColor: DIFFICULTY_COLORS[concept.difficulty] },
              ]}
            >
              <Text style={styles.badgeText}>{concept.difficulty}</Text>
            </View>
          </View>
          <Text style={styles.summary} numberOfLines={4}>
            {concept.summary}
          </Text>
          <Text style={styles.tapHint}>Tap for details</Text>
        </View>
      </Animated.View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  card: {
    position: "absolute",
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
    backgroundColor: "#fff",
    borderRadius: 0,
    overflow: "hidden",
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
  },
  image: {
    width: "100%",
    height: "35%",
  },
  content: {
    flex: 1,
    padding: 20,
    justifyContent: "space-between",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 12,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#1a1a2e",
    flex: 1,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
  summary: {
    fontSize: 15,
    lineHeight: 22,
    color: "#444",
    flex: 1,
    marginTop: 12,
  },
  tapHint: {
    fontSize: 13,
    color: "#aaa",
    textAlign: "center",
    marginTop: 8,
  },
});
