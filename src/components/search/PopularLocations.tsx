import React from "react";
import { View, Text } from "react-native";
import { colors } from "@/src/theme/tokens";

interface PopularLocationsProps {
  selectedCity: string;
}

export default function PopularLocations({
  selectedCity,
}: PopularLocationsProps) {
  return (
    <View className="flex-1" style={{ backgroundColor: colors.palette.neutral[50] }}>
      <View className="px-4 py-6">
        <Text className="font-body text-lg font-semibold mb-4" style={{ color: colors.palette.neutral[800] }}>
          Popular locations
        </Text>
        <Text className="font-body" style={{ color: colors.palette.neutral[500] }}>
          {/* TODO: Add popular locations for {selectedCity} */}
          Popular locations in {selectedCity} will appear here
        </Text>
      </View>
    </View>
  );
}
