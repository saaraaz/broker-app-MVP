import "../global.css";
import "../src/lib/nativewind-setup"; // Register expo-image with NativeWind
import { Stack } from "expo-router";
import { View } from "react-native";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient, useSetupQueryClient } from "@/src/lib/queryClient";
import GlobalModals from "@/src/components/GlobalModals";
import { colors } from "@/src/theme/tokens";

function RootLayoutContent() {
  // 🚀 Setup React Native specific query client behavior
  useSetupQueryClient();

  return (
    <View
      className="flex-1"
      style={{ backgroundColor: colors.palette.neutral[950] }}
    >
      <Stack screenOptions={{ headerShown: false }} />
      <GlobalModals />
    </View>
  );
}

export default function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <RootLayoutContent />
    </QueryClientProvider>
  );
}
