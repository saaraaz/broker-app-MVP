import { View, Text } from "react-native";
import { StatusBar } from "expo-status-bar";
import { colors } from "@/src/theme/tokens";

export default function TransactionsScreen() {
  return (
    <View className="flex-1 items-center justify-center" style={{ backgroundColor: colors.palette.neutral[950] }}>
      <StatusBar style="light" backgroundColor={colors.palette.neutral[950]} />
      <Text className="font-body" style={{ color: colors.palette.neutral[50] }}>
        Recent transactions will appear here.
      </Text>
    </View>
  );
}
