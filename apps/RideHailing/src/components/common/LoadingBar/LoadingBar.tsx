import React, { useEffect, useRef } from "react";
import { View, Animated, StyleSheet, Text } from "react-native";

interface ProgressBarProps {
  duration: number; // in milliseconds
  text?: string;
  onComplete?: () => void;
}

const LoadingBar: React.FC<ProgressBarProps> = ({ duration, text = "", onComplete }) => {
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(progress, {
      toValue: 1,
      duration: duration,
      useNativeDriver: false,
    }).start(() => {
      if (onComplete) onComplete();
    });
  }, [duration]);

  const widthInterpolated = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ["0%", "100%"],
  });

  return (
    <View style={styles.container}>
      <Text style={styles.text}>{text}</Text>
      <View style={styles.barBackground}>
        <Animated.View style={[styles.barFill, { width: widthInterpolated }]} />
      </View>
    </View>
  );
};

export default LoadingBar;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    // paddingHorizontal: 16,
    marginBottom: 12,
  },
  text: {
    fontSize: 14,
    fontWeight: "500",
    marginBottom: 6,
    color: "#333",
  },
  barBackground: {
    width: "100%",
    height: 6,
    backgroundColor: "#E0E0E0",
    borderRadius: 3,
    overflow: "hidden",
  },
  barFill: {
    height: 6,
    backgroundColor: "#00ADEF",
    borderRadius: 3,
  },
});
