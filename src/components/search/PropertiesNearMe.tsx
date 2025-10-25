import React from "react";
import { View, Pressable, Text } from "react-native";
import { MapPin } from "lucide-react-native";
import { colors } from "@/src/theme/tokens";

interface PropertiesNearMeProps {
  onSelectLocation?: () => void;
}

export default function PropertiesNearMe({
  onSelectLocation,
}: PropertiesNearMeProps) {
  return (
    <View className="px-4 py-4 mb-4 border-b border-gray-200">
      <Pressable
        testID="properties-near-me-button"
        className="flex-row items-center"
        onPress={onSelectLocation}
        accessibilityRole="button"
        accessibilityLabel="Find properties near me"
        disabled={!onSelectLocation}
      >
        <MapPin size={20} color={colors.muted} />
        <Text className="text-gray-800 font-body text-lg ml-3">
          Properties near me
        </Text>
      </Pressable>
    </View>
  );
}
