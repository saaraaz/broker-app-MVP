import React from "react";
import { View, Pressable, Text } from "react-native";
import { MapPin } from "lucide-react-native";
import { colors } from "@/src/theme/tokens";

interface SearchSuggestion {
  id: string;
  name: string;
  city?: string;
  type: "city" | "area";
}

interface SearchSuggestionsProps {
  suggestions: SearchSuggestion[];
  onSelectSuggestion: (suggestion: SearchSuggestion) => void;
}

export default function SearchSuggestions({
  suggestions,
  onSelectSuggestion,
}: SearchSuggestionsProps) {
  return (
    <View className="flex-1" style={{ backgroundColor: colors.palette.neutral[50] }}>
      <View className="px-4 py-4">
        {suggestions.map((suggestion) => (
          <Pressable
            testID={`search-suggestion-${suggestion.id}`}
            key={suggestion.id}
            className="flex-row items-center py-3"
            style={{ borderBottomWidth: 1, borderBottomColor: colors.palette.neutral[100] }}
            onPress={() => onSelectSuggestion(suggestion)}
            accessibilityRole="button"
            accessibilityLabel={`Search for ${suggestion.name}`}
          >
            <MapPin size={20} color={colors.semantic.text.secondary} />
            <View className="ml-3">
              <Text className="font-body text-base" style={{ color: colors.palette.neutral[800] }}>
                {suggestion.name}
              </Text>
              {suggestion.city && (
                <Text className="font-body text-sm" style={{ color: colors.palette.neutral[500] }}>
                  {suggestion.city}
                </Text>
              )}
            </View>
          </Pressable>
        ))}
      </View>
    </View>
  );
}
