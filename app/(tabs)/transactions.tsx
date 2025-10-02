import { View, Text } from "react-native";
import { StatusBar } from "expo-status-bar";
import { colors } from "@/src/theme/tokens";

export default function TransactionsScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-navy">
      <StatusBar style="light" backgroundColor={colors.navy} />
      <Text className="text-cream font-body">
        Recent transactions will appear here.
      </Text>
    </View>
  );
}
