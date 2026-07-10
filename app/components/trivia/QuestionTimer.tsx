import React, { useEffect, useRef, useState } from "react";
import { Animated, StyleSheet, Text, View } from "react-native";

type QuestionTimerProps = {
  duration: number;
  isRunning: boolean;
  onTimeOver: () => void;
  resetKey?: string | number;
};

export default function QuestionTimer({
  duration,
  isRunning,
  onTimeOver,
  resetKey,
}: QuestionTimerProps) {
  const [timeLeft, setTimeLeft] = useState(duration);
  const progress = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    setTimeLeft(duration);
    progress.setValue(1);
  }, [duration, resetKey, progress]);

  useEffect(() => {
    if (!isRunning) {
      progress.stopAnimation();
      return;
    }

    Animated.timing(progress, {
      toValue: 0,
      duration: duration * 1000,
      useNativeDriver: false,
    }).start(({ finished }) => {
      if (finished) {
        onTimeOver();
      }
    });

    return () => {
      progress.stopAnimation();
    };
  }, [isRunning, duration, resetKey, progress, onTimeOver]);

  useEffect(() => {
    if (!isRunning || timeLeft === 0) {
      return;
    }

    const intervalId = setInterval(() => {
      setTimeLeft((prevTime) => {
        if (prevTime <= 1) {
          return 0;
        }

        return prevTime - 1;
      });
    }, 1000);

    return () => clearInterval(intervalId);
  }, [isRunning, timeLeft]);

  const fillWidth = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ["0%", "100%"],
  });

  const fillColor = progress.interpolate({
    inputRange: [0, 0.35, 1],
    outputRange: ["#EF4444", "#F59E0B", "#2563EB"],
  });

  return (
    <View style={styles.timerWrapper}>
      <Animated.View
        style={[
          styles.timerFill,
          {
            width: fillWidth,
            backgroundColor: fillColor,
          },
        ]}
      />

      <Text style={styles.timerText}>{timeLeft}s</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  timerWrapper: {
    width: "100%",
    height: 34,
    backgroundColor: "#E5E7EB",
    borderRadius: 999,
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 12,
    marginBottom: 20,
  },
  timerFill: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    borderRadius: 999,
  },
  timerText: {
    fontSize: 14,
    fontWeight: "800",
    color: "#111827",
    zIndex: 1,
  },
});