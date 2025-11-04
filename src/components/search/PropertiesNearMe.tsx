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
    <View className="px-4 py-4 mb-4" style={{ borderBottomWidth: 1, borderBottomColor: colors.palette.neutral[200] }}>
      <Pressable
        testID="properties-near-me-button"
        className="flex-row items-center"
        onPress={onSelectLocation}
        accessibilityRole="button"
        accessibilityLabel="Find properties near me"
        disabled={!onSelectLocation}
      >
        <MapPin size={20} color={colors.semantic.text.secondary} />
        <Text className="font-body text-lg ml-3" style={{ color: colors.palette.neutral[800] }}>
          Properties near me
        </Text>
      </Pressable>
    </View>
  );
}
