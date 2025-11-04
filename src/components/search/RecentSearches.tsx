import React from "react";
import { View, Pressable, Text } from "react-native";
import { MapPin } from "lucide-react-native";
import { colors } from "@/src/theme/tokens";

interface RecentSearchesProps {
  onSelectCity: (city: string) => void;
  onSelectArea: (area: string, city?: string) => void;
  onCloseInfoMessage: () => void;
}

export default function RecentSearches({
  onSelectCity,
  onSelectArea,
  onCloseInfoMessage,
}: RecentSearchesProps) {
  return (
    <View className="px-4 pb-6">
      <Text className="font-body text-lg font-semibold mb-4" style={{ color: colors.palette.neutral[800] }}>
        Recent searches
      </Text>

      {/* Mock Recent Search Items */}
      <Pressable
        testID="recent-search-dubai"
        className="flex-row items-center py-3"
        onPress={() => {
          onSelectCity("Dubai");
          onCloseInfoMessage(); // Close info modal when selecting recent search
        }}
        accessibilityRole="button"
        accessibilityLabel="Search Dubai"
      >
        <MapPin size={20} color={colors.semantic.text.secondary} />
        <View className="ml-3">
          <Text className="font-body text-base" style={{ color: colors.palette.neutral[800] }}>Dubai</Text>
        </View>
      </Pressable>

      <Pressable
        testID="recent-search-downtown-dubai"
        className="flex-row items-center py-3"
        onPress={() => {
          onSelectArea("Downtown Dubai", "Dubai");
          onCloseInfoMessage(); // Close info modal when selecting recent search
        }}
        accessibilityRole="button"
        accessibilityLabel="Search Downtown Dubai"
      >
        <MapPin size={20} color={colors.semantic.text.secondary} />
        <View className="ml-3">
          <Text className="font-body text-base" style={{ color: colors.palette.neutral[800] }}>
            Downtown Dubai
          </Text>
          <Text className="font-body text-sm" style={{ color: colors.palette.neutral[500] }}>Dubai</Text>
        </View>
      </Pressable>
    </View>
  );
}
