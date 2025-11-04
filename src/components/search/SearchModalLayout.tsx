import React from "react";
import { View, SafeAreaView, Pressable, TextInput } from "react-native";
import { Search, X } from "lucide-react-native";
import BrokerButton from "@/src/components/BrokerButton";
import BrokerChip from "@/src/components/BrokerChip";
import { colors } from "@/src/theme/tokens";

interface SearchModalLayoutProps {
  // Close functionality
  onClose: () => void;

  // Search input
  searchQuery: string;
  onSearchQueryChange: (query: string) => void;
  searchInputRef: React.RefObject<TextInput | null>;
  isSearchFocused: boolean;
  onSearchFocus: () => void;
  onSearchBlur: () => void;

  // City selection
  selectedCity: string | null;
  onCitySelect: (city: string | null) => void;

  // Search terms (chips)
  selectedSearchTerms: string[];
  selectedTermTypes: string[];
  onRemoveSearchTerm: (index: number) => void;

  // Info message state
  onCloseInfoMessage: () => void;

  // Properties count for bottom button
  propertyCount: number;
  onShowProperties: () => void;

  // Content area
  children: React.ReactNode;
}

export default function SearchModalLayout({
  onClose,
  searchQuery,
  onSearchQueryChange,
  searchInputRef,
  isSearchFocused,
  onSearchFocus,
  onSearchBlur,
  selectedCity,
  onCitySelect,
  selectedSearchTerms,
  onRemoveSearchTerm,
  onCloseInfoMessage,
  propertyCount,
  onShowProperties,
  children,
}: SearchModalLayoutProps) {
  return (
    <SafeAreaView className="flex-1" style={{ backgroundColor: colors.semantic.background.inverse }}>
      {/* Header */}
      <View className="px-2 py-0 flex-row items-center">
        <BrokerButton
          testID="search-modal-cancel-button"
          title="Cancel"
          variant="action-secondary"
          size="lg"
          onPress={onClose}
          accessibilityLabel="Close search"
        />
      </View>

      {/* Search Input */}
      <View className="px-6 pb-4">
        <View
          className="flex-row items-center rounded-lg px-4 py-3"
          style={{
            backgroundColor: colors.semantic.background.inverse,
            borderWidth: 1,
            borderColor: isSearchFocused ? colors.semantic.border.focused : colors.palette.neutral[300]
          }}
        >
          <Search size={20} color={colors.semantic.text.secondary} />
          <TextInput
            testID="search-modal-input"
            ref={searchInputRef}
            className="flex-1 ml-3 font-body text-base"
            style={{ color: colors.palette.neutral[800] }}
            placeholder="City, area or building"
            placeholderTextColor={colors.semantic.text.secondary}
            value={searchQuery}
            onChangeText={onSearchQueryChange}
            onFocus={onSearchFocus}
            onBlur={onSearchBlur}
            autoFocus
          />
          {searchQuery.length > 0 && (
            <Pressable
              testID="search-modal-clear-button"
              onPress={() => onSearchQueryChange("")}
              className="w-6 h-6 rounded-full items-center justify-center"
              style={{ backgroundColor: colors.palette.neutral[500] }}
              accessibilityRole="button"
              accessibilityLabel="Clear search"
            >
              <X size={14} color="white" />
            </Pressable>
          )}
        </View>
      </View>

      {/* City Filter Buttons - Only show when not typing and no search terms selected */}
      {searchQuery.length === 0 && selectedSearchTerms.length === 0 && (
        <View className="px-6 pb-4">
          <View className="flex-row gap-3">
            {["Dubai", "Abu Dhabi", "Sharjah"].map((city) => (
              <BrokerButton
                testID={`city-filter-${city
                  .toLowerCase()
                  .replace(/\s+/g, "-")}`}
                key={city}
                title={city}
                variant="selection-light"
                selected={selectedCity === city}
                onPress={() => {
                  onCitySelect(selectedCity === city ? null : city);
                  searchInputRef.current?.blur();
                  onCloseInfoMessage(); // Close info modal when selecting city
                }}
                accessibilityLabel={`Filter by ${city}`}
              />
            ))}
          </View>
        </View>
      )}

      {/* Selected Search Terms */}
      {selectedSearchTerms.length > 0 && (
        <View className="px-6 pb-6">
          <View className="flex-row flex-wrap gap-3">
            {selectedSearchTerms.map((term, index) => (
              <BrokerChip
                testID={`search-term-chip-${index}`}
                key={`${term}-${index}`}
                title={term}
                size="sm"
                onPress={() => {
                  onRemoveSearchTerm(index);
                  onCloseInfoMessage(); // Close info modal when removing search term
                }}
                icon={<X size={14} color={colors.semantic.interactive.default} />}
                accessibilityLabel={`Remove ${term} filter`}
              />
            ))}
          </View>
        </View>
      )}

      {/* Content Area */}
      {children}

      {/* Bottom Button */}
      <View className="px-6 py-6">
        <BrokerButton
          testID="search-modal-show-properties-button"
          title={
            propertyCount === 0
              ? "No properties available"
              : `Show ${propertyCount.toLocaleString()} properties`
          }
          variant="action-primary"
          size="lg"
          disabled={propertyCount === 0}
          onPress={
            propertyCount === 0
              ? () => {}
              : () => {
                  // If user typed something but didn't select, clear the query
                  if (searchQuery.length > 0) {
                    onSearchQueryChange("");
                  }
                  onCloseInfoMessage(); // Close info modal when showing properties
                  onShowProperties();
                }
          }
          accessibilityLabel={
            propertyCount === 0
              ? "No properties available for current search"
              : `Show ${propertyCount} properties`
          }
        />
      </View>
    </SafeAreaView>
  );
}
