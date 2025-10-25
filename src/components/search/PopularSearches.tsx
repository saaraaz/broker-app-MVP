import React from "react";
import { View, Pressable, Text } from "react-native";
import { Info, X } from "lucide-react-native";
import { colors } from "@/src/theme/tokens";

interface PopularSearchesProps {
  selectedSearchTerms: string[];
  showInfoMessage: boolean;
  onToggleInfoMessage: () => void;
  onCloseInfoMessage: () => void;
}

export default function PopularSearches({
  selectedSearchTerms,
  showInfoMessage,
  onToggleInfoMessage,
  onCloseInfoMessage,
}: PopularSearchesProps) {
  return (
    <View className="flex-1 bg-cream">
      <View className="px-4 py-6">
        {selectedSearchTerms.length > 1 && (
          <Text className="text-gray-500 font-body mb-4">
            Showing properties from {selectedSearchTerms.length} selected areas
          </Text>
        )}

        <View className="flex-row items-center mb-4">
          <Text className="text-gray-800 font-body text-lg font-semibold">
            Popular searches
          </Text>
          <View className="relative">
            <Pressable
              testID="popular-searches-info-button"
              className="w-5 h-5 rounded-full border border-gray-400 items-center justify-center ml-2"
              onPress={onToggleInfoMessage}
              accessibilityRole="button"
              accessibilityLabel="Toggle search info"
            >
              <Info size={12} color={colors["gray-400"]} />
            </Pressable>

            {/* Positioned Info Tooltip */}
            {showInfoMessage && (
              <View className="absolute top-8 z-50" style={{ right: -130 }}>
                <Pressable onPress={onCloseInfoMessage}>
                  <View
                    className="bg-red rounded-lg p-4 flex-row items-center"
                    style={{
                      width: 280,
                      shadowColor: "#000",
                      shadowOffset: { width: 0, height: 2 },
                      shadowOpacity: 0.25,
                      shadowRadius: 8,
                      elevation: 5,
                    }}
                  >
                    {/* Arrow pointing up */}
                    <View
                      className="absolute -top-2"
                      style={{
                        left: 135,
                        width: 0,
                        height: 0,
                        borderLeftWidth: 8,
                        borderRightWidth: 8,
                        borderBottomWidth: 8,
                        borderLeftColor: "transparent",
                        borderRightColor: "transparent",
                        borderBottomColor: colors.red,
                      }}
                    />
                    <Text className="text-white font-body flex-1 mr-4">
                      You're 2 times more likely to find your dream home using
                      these filters
                    </Text>
                    <Pressable onPress={onCloseInfoMessage}>
                      <X size={18} color="white" />
                    </Pressable>
                  </View>
                </Pressable>
              </View>
            )}
          </View>
        </View>

        {/* Bedrooms Section */}
        <View className="mb-6">
          <View className="flex-row items-center mb-3">
            <View className="w-6 h-6 bg-gray-200 rounded items-center justify-center mr-2">
              <Text className="text-gray-600 text-sm">🛏️</Text>
            </View>
            <Text className="text-gray-800 font-body text-base">Bedrooms</Text>
          </View>

          <View className="flex-row gap-3">
            {[
              { label: "1 bed", type: "Apartment" },
              { label: "2 beds", type: "Apartment" },
              { label: "Studio", type: "Apartment" },
              { label: "3 beds", type: "Apartment" },
            ].map((item, index) => (
              <View key={index} className="bg-gray-100 px-3 py-2 rounded-lg">
                <Text className="text-gray-800 font-body text-sm">
                  {item.label}
                </Text>
                <Text className="text-gray-500 font-body text-xs">
                  {item.type}
                </Text>
              </View>
            ))}
          </View>
        </View>

        <Text className="text-gray-500 font-body text-sm">
          {/* TODO: Add more amenity filters */}
          More search filters will appear here
        </Text>
      </View>
    </View>
  );
}
