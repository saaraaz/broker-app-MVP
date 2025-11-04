import React, { useEffect } from "react";
import { View, Text, Animated } from "react-native";
import { colors } from "@/src/theme/tokens";

interface ToastProps {
  visible: boolean;
  message: string;
  duration?: number;
  onHide?: () => void;
}

export default function Toast({
  visible,
  message,
  duration = 3000,
  onHide,
}: ToastProps) {
  const opacity = React.useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      // Fade in
      Animated.timing(opacity, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }).start();

      // Auto hide after duration
      const timer = setTimeout(() => {
        Animated.timing(opacity, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }).start(() => {
          onHide?.();
        });
      }, duration);

      return () => clearTimeout(timer);
    } else {
      opacity.setValue(0);
    }
  }, [visible, duration, onHide, opacity]);

  if (!visible) return null;

  return (
    <Animated.View
      style={{
        opacity,
        position: "absolute",
        bottom: 100,
        left: 20,
        right: 20,
        zIndex: 9999,
      }}
    >
      <View
        className="rounded-2xl px-6 py-4 shadow-lg"
        style={{
          backgroundColor: colors.palette.neutral[950],
        }}
      >
        <Text
          className="font-body text-base text-center"
          style={{ color: colors.semantic.text.primary }}
        >
          {message}
        </Text>
      </View>
    </Animated.View>
  );
}
