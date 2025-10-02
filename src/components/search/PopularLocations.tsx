import React from "react";
import { View, Text } from "react-native";

interface PopularLocationsProps {
  selectedCity: string;
}

export default function PopularLocations({
  selectedCity,
}: PopularLocationsProps) {
  return (
    <View className="flex-1 bg-cream">
      <View className="px-4 py-6">
        <Text className="text-gray-800 font-body text-lg font-semibold mb-4">
          Popular locations
        </Text>
        <Text className="text-gray-500 font-body">
          {/* TODO: Add popular locations for {selectedCity} */}
          Popular locations in {selectedCity} will appear here
        </Text>
      </View>
    </View>
  );
}
