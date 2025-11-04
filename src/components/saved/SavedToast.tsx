import React from "react";
import { View, Text, Pressable, Image } from "react-native";
import { Property } from "@/src/types";

interface SavedToastProps {
  property: Property | null;
  listName: string;
  onChangePress: () => void;
}

export default function SavedToast({
  property,
  listName,
  onChangePress,
}: SavedToastProps) {
  if (!property) return null;

  return (
    <View className="absolute bottom-20 left-4 right-4 rounded-lg p-4 flex-row items-center shadow-lg" style={{ backgroundColor: colors.palette.neutral[800] }}>
      {/* Property thumbnail */}
      <Image
        source={{ uri: property.images[0] }}
        className="w-12 h-12 rounded-md mr-3"
        resizeMode="cover"
      />

      {/* Text content */}
      <View className="flex-1">
        <Text className="text-white font-body text-base">
          Saved to "{listName}"
        </Text>
      </View>

      {/* Change button */}
      <Pressable
        onPress={onChangePress}
        className="ml-3"
        accessibilityRole="button"
        accessibilityLabel="Change save location"
      >
        <Text className="text-blue-400 font-body text-base font-medium">
          Change
        </Text>
      </Pressable>
    </View>
  );
}
