import React, { useState, useEffect, useMemo, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Modal,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { X, Search } from "lucide-react-native";
import BrokerButton from "@/src/components/BrokerButton";
import { colors } from "@/src/theme/tokens";

import { useFilterStore } from "@/src/stores/filterStore";
import { usePropertiesForAmenitiesModal } from "@/src/hooks/useFilters";
import type { AmenitiesFilters, AmenityType } from "@/src/stores/filterStore";
import type {
  PopularAmenity,
  InPropertyAmenity,
  BuildingCommunityAmenity,
  OutdoorGardenAmenity,
} from "@/src/types";

interface AmenitiesModalProps {
  visible: boolean;
  onClose: () => void;
}

// Amenities data organized by categories
const POPULAR_AMENITIES: PopularAmenity[] = [
  "Balcony",
  "Central A/C",
  "Maids Room",
  "Pets Allowed",
  "Private Pool",
  "View of Water",
];

const IN_PROPERTY_AMENITIES: InPropertyAmenity[] = [
  "Built in Wardrobes",
  "Kitchen Appliances",
  "Mezzanine",
  "Networked",
  "Private Gym",
  "Private Jacuzzi",
  "Study",
  "Vastu-compliant",
  "View of Landmark",
  "Walk-in Closet",
];

const BUILDING_COMMUNITY_AMENITIES: BuildingCommunityAmenity[] = [
  "Children's Play Area",
  "Children's Pool",
  "Concierge",
  "Conference room",
  "Covered Parking",
  "Dining in building",
  "Lobby in Building",
  "Maid Service",
  "Pantry",
  "Security",
  "Shared Gym",
  "Shared Pool",
  "Shared Spa",
];

const OUTDOOR_GARDEN_AMENITIES: OutdoorGardenAmenity[] = [
  "Barbecue Area",
  "Private Garden",
];

export default function AmenitiesModal({
  visible,
  onClose,
}: AmenitiesModalProps) {
  const { amenities, setAmenities } = useFilterStore();
  const propertiesForModal = usePropertiesForAmenitiesModal(); // Gets properties filtered by ALL other filters except amenities

  // Local state for temporary selections and search
  const [tempAmenities, setTempAmenities] =
    useState<AmenitiesFilters>(amenities);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [showCancelButton, setShowCancelButton] = useState(false);

  // Ref for TextInput to control focus
  const searchInputRef = useRef<TextInput>(null);

  // Reset temp state when modal opens or store state changes
  useEffect(() => {
    setTempAmenities(amenities);
    setSearchQuery(""); // Reset search when modal opens
    setIsSearchFocused(false); // Reset focus state when modal opens
    setShowCancelButton(false); // Reset cancel button when modal opens
  }, [amenities, visible]);

  // Filter amenities based on search query
  const filteredAmenities = useMemo(() => {
    if (!searchQuery.trim()) {
      return {
        popular: POPULAR_AMENITIES,
        inProperty: IN_PROPERTY_AMENITIES,
        buildingCommunity: BUILDING_COMMUNITY_AMENITIES,
        outdoorGarden: OUTDOOR_GARDEN_AMENITIES,
      };
    }

    const query = searchQuery.toLowerCase();
    return {
      popular: POPULAR_AMENITIES.filter((amenity) =>
        amenity.toLowerCase().includes(query)
      ),
      inProperty: IN_PROPERTY_AMENITIES.filter((amenity) =>
        amenity.toLowerCase().includes(query)
      ),
      buildingCommunity: BUILDING_COMMUNITY_AMENITIES.filter((amenity) =>
        amenity.toLowerCase().includes(query)
      ),
      outdoorGarden: OUTDOOR_GARDEN_AMENITIES.filter((amenity) =>
        amenity.toLowerCase().includes(query)
      ),
    };
  }, [searchQuery]);

  // Calculate property count based on temp selection
  // Calculate dynamic count using Equal Filter Treatment
  const dynamicPropertyCount = useMemo(() => {
    let filtered = propertiesForModal; // Already filtered by all OTHER filters!

    // Filter based on temp amenities selection
    if (tempAmenities.selectedAmenities.length > 0) {
      filtered = filtered.filter((property) => {
        if (!property.amenities) return false;

        // Check if ALL selected amenities are available in the property
        return tempAmenities.selectedAmenities.every((selectedAmenity) => {
          return (
            property.amenities!.popular.includes(selectedAmenity as any) ||
            property.amenities!.inProperty.includes(selectedAmenity as any) ||
            property.amenities!.buildingCommunity.includes(
              selectedAmenity as any
            ) ||
            property.amenities!.outdoorGarden.includes(selectedAmenity as any)
          );
        });
      });
    }

    return filtered.length;
  }, [tempAmenities, propertiesForModal]);

  const handleApply = () => {
    setAmenities(tempAmenities);
    onClose();
  };

  const handleClear = () => {
    setTempAmenities({ selectedAmenities: [] });
  };

  const handleSearchCancel = () => {
    setSearchQuery("");
    setIsSearchFocused(false);
    setShowCancelButton(false); // Hide cancel button only when clicked
    // Explicitly blur the TextInput to ensure focus is lost
    searchInputRef.current?.blur();
  };

  const handleSearchFocus = () => {
    setIsSearchFocused(true);
    setShowCancelButton(true); // Show cancel button when focused
  };

  const handleSearchBlur = () => {
    setIsSearchFocused(false);
  };

  // Toggle amenity selection
  const toggleAmenity = (amenity: AmenityType) => {
    const currentAmenities = [...tempAmenities.selectedAmenities];
    const index = currentAmenities.indexOf(amenity);

    if (index > -1) {
      currentAmenities.splice(index, 1);
    } else {
      currentAmenities.push(amenity);
    }

    setTempAmenities({
      selectedAmenities: currentAmenities,
    });

    // Blur input when item is selected/deselected
    setIsSearchFocused(false);
    searchInputRef.current?.blur();
  };

  const AmenityButton = ({ amenity }: { amenity: AmenityType }) => {
    const isSelected = tempAmenities.selectedAmenities.includes(amenity);

    return (
      <BrokerButton
        testID={`amenity-${amenity
          .toLowerCase()
          .replace(/\s+/g, "-")
          .replace(/\//g, "-")}`}
        title={amenity}
        variant="selection-secondary"
        size="md"
        selected={isSelected}
        onPress={() => toggleAmenity(amenity)}
        accessibilityLabel={`${
          isSelected ? "Deselect" : "Select"
        } ${amenity} amenity`}
        styleOverrides={{
          paddingY: 8,
          paddingX: 12,
          borderRadius: 8,
        }}
      />
    );
  };

  const AmenitySection = ({
    title,
    amenities,
    icon,
  }: {
    title: string;
    amenities: AmenityType[];
    icon?: React.ReactNode;
  }) => {
    if (amenities.length === 0) return null;

    return (
      <View className="mb-6">
        <View className="flex-row items-center mb-3">
          {icon && <View className="mr-2">{icon}</View>}
          <Text className="text-lg font-semibold" style={{ color: colors.palette.neutral[950] }}>{title}</Text>
        </View>
        <View className="flex-row flex-wrap gap-2">
          {amenities.map((amenity) => (
            <AmenityButton key={amenity} amenity={amenity} />
          ))}
        </View>
      </View>
    );
  };

  const hasAnySelection = tempAmenities.selectedAmenities.length > 0;

  return (
    <Modal
      testID="amenities-modal"
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <SafeAreaView className="flex-1" style={{ backgroundColor: colors.semantic.background.inverse }}>
          {/* Header */}
          <View className="px-6 py-4" style={{ backgroundColor: colors.semantic.background.inverse }}>
            {/* Header with title and close button */}
            <View className="flex-row justify-between items-center mb-4">
              <Text className="text-xl font-semibold" style={{ color: colors.palette.neutral[950] }}>Amenities</Text>
              <TouchableOpacity
                onPress={onClose}
                className="p-2 -mr-2"
                accessibilityLabel="Close amenities filter"
              >
                <X size={24} color={colors.palette.neutral[500]} />
              </TouchableOpacity>
            </View>

            {/* Search Input with Cancel Button */}
            <View className="flex-row items-center gap-2">
              <View className="flex-row items-center rounded-lg px-4 py-3 flex-1" style={{ backgroundColor: colors.semantic.background.inverse, borderWidth: 1, borderColor: colors.palette.neutral[300] }}>
                <Search size={20} color={colors.semantic.text.secondary} />
                <TextInput
                  testID="amenities-search-input"
                  ref={searchInputRef}
                  className="flex-1 ml-3 font-body text-base"
                  style={{ color: colors.palette.neutral[800] }}
                  placeholder="Search amenities..."
                  placeholderTextColor={colors.semantic.text.secondary}
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                  onFocus={handleSearchFocus}
                  onBlur={handleSearchBlur}
                />
              </View>
              {showCancelButton && (
                <BrokerButton
                  testID="amenities-search-cancel-button"
                  title="Cancel"
                  variant="action-secondary"
                  size="lg"
                  onPress={handleSearchCancel}
                  accessibilityLabel="Cancel search"
                  styleOverrides={{
                    paddingX: 8,
                  }}
                />
              )}
            </View>
          </View>

          {/* Content Area - Scrollable */}
          <ScrollView
            className="flex-1"
            style={{ backgroundColor: colors.palette.neutral[50] }}
            contentContainerStyle={{
              paddingHorizontal: 24,
              paddingTop: 20,
              paddingBottom: 16,
            }}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            <AmenitySection
              title="Popular"
              amenities={filteredAmenities.popular}
              icon={<Text className="text-lg">🏆</Text>}
            />

            <AmenitySection
              title="In the property"
              amenities={filteredAmenities.inProperty}
              icon={<Text className="text-lg">🏠</Text>}
            />

            <AmenitySection
              title="Building / community"
              amenities={filteredAmenities.buildingCommunity}
              icon={<Text className="text-lg">🏢</Text>}
            />

            <AmenitySection
              title="Outdoor / garden"
              amenities={filteredAmenities.outdoorGarden}
              icon={<Text className="text-lg">🌳</Text>}
            />

            {/* Show message when search yields no results */}
            {searchQuery.trim() &&
              Object.values(filteredAmenities).every(
                (arr) => arr.length === 0
              ) && (
                <View className="py-8 items-center">
                  <Text className="text-center" style={{ color: colors.palette.neutral[500] }}>
                    No amenities found for "{searchQuery}"
                  </Text>
                </View>
              )}
          </ScrollView>

          {/* Footer */}
          <View className="px-6 py-6" style={{ backgroundColor: colors.semantic.background.inverse }}>
            <View className="flex-row justify-between items-center">
              {/* Clear button - shown if there are selections */}
              {hasAnySelection ? (
                <BrokerButton
                  testID="amenities-clear-button"
                  title="Clear"
                  variant="action-secondary"
                  size="lg"
                  onPress={handleClear}
                  accessibilityLabel="Clear amenities selection"
                />
              ) : (
                <View />
              )}

              {/* Show results button - always shown when input is NOT focused */}
              {!isSearchFocused && (
                <BrokerButton
                  testID="amenities-apply-button"
                  title={
                    dynamicPropertyCount === 0
                      ? "No properties available"
                      : `Show ${dynamicPropertyCount.toLocaleString()} properties`
                  }
                  variant="action-primary"
                  size="lg"
                  onPress={dynamicPropertyCount === 0 ? () => {} : handleApply}
                  disabled={dynamicPropertyCount === 0}
                  accessibilityLabel={
                    dynamicPropertyCount === 0
                      ? "No properties available for current amenities selection"
                      : `Apply amenities filter and show ${dynamicPropertyCount} properties`
                  }
                />
              )}
            </View>
          </View>
        </SafeAreaView>
      </KeyboardAvoidingView>
    </Modal>
  );
}
