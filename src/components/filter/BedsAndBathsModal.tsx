import React, { useState, useEffect, useMemo } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { X } from "lucide-react-native";
import ModalLayout from "@/src/components/ModalLayout";
import BrokerButton from "@/src/components/BrokerButton";
import { colors } from "@/src/theme/tokens";

import { useFilterStore } from "@/src/stores/filterStore";
import { usePropertiesForBedsAndBathsModal } from "@/src/hooks/useFilters";
import type { BedsAndBathsFilters } from "@/src/stores/filterStore";

interface BedsAndBathsModalProps {
  visible: boolean;
  onClose: () => void;
}

// Available bedroom and bathroom options
const BEDROOM_OPTIONS = ["Studio", "1", "2", "3", "4", "5", "6", "7", "7+"];
const BATHROOM_OPTIONS = ["1", "2", "3", "4", "5", "6", "7", "7+"];

export default function BedsAndBathsModal({
  visible,
  onClose,
}: BedsAndBathsModalProps) {
  const { bedsAndBaths, setBedsAndBaths } = useFilterStore();
  const propertiesForModal = usePropertiesForBedsAndBathsModal(); // Gets properties filtered by ALL other filters except bedsAndBaths

  // Local state for temporary selections
  const [tempBedsAndBaths, setTempBedsAndBaths] =
    useState<BedsAndBathsFilters>(bedsAndBaths);

  // Reset temp state when modal opens or store state changes
  useEffect(() => {
    setTempBedsAndBaths(bedsAndBaths);
  }, [bedsAndBaths, visible]);

  // Calculate property count based on temp selection
  // Calculate dynamic count using Equal Filter Treatment
  const dynamicPropertyCount = useMemo(() => {
    let filtered = propertiesForModal; // Already filtered by all OTHER filters!

    // Filter based on temp beds and baths selection
    if (
      tempBedsAndBaths.bedrooms.length > 0 ||
      tempBedsAndBaths.bathrooms.length > 0
    ) {
      filtered = filtered.filter((property) => {
        let bedroomMatch = true;
        let bathroomMatch = true;

        // Check bedroom criteria
        if (tempBedsAndBaths.bedrooms.length > 0) {
          bedroomMatch = tempBedsAndBaths.bedrooms.some((bedroom) => {
            if (bedroom === "Studio") {
              return property.beds === 0; // Studio = 0 bedrooms
            } else if (bedroom === "7+") {
              return property.beds >= 7;
            } else {
              return property.beds === parseInt(bedroom, 10);
            }
          });
        }

        // Check bathroom criteria
        if (tempBedsAndBaths.bathrooms.length > 0) {
          bathroomMatch = tempBedsAndBaths.bathrooms.some((bathroom) => {
            if (bathroom === "7+") {
              return property.baths >= 7;
            } else {
              return property.baths === parseInt(bathroom, 10);
            }
          });
        }

        return bedroomMatch && bathroomMatch;
      });
    }

    return filtered.length;
  }, [tempBedsAndBaths, propertiesForModal]);

  const handleApply = () => {
    setBedsAndBaths(tempBedsAndBaths);
    onClose();
  };

  const handleClear = () => {
    setTempBedsAndBaths({ bedrooms: [], bathrooms: [] });
  };

  // Toggle selection for bedrooms
  const toggleBedroom = (bedroom: string) => {
    const currentBedrooms = [...tempBedsAndBaths.bedrooms];
    const index = currentBedrooms.indexOf(bedroom);

    if (index > -1) {
      currentBedrooms.splice(index, 1);
    } else {
      currentBedrooms.push(bedroom);
    }

    setTempBedsAndBaths({
      ...tempBedsAndBaths,
      bedrooms: currentBedrooms,
    });
  };

  // Toggle selection for bathrooms
  const toggleBathroom = (bathroom: string) => {
    const currentBathrooms = [...tempBedsAndBaths.bathrooms];
    const index = currentBathrooms.indexOf(bathroom);

    if (index > -1) {
      currentBathrooms.splice(index, 1);
    } else {
      currentBathrooms.push(bathroom);
    }

    setTempBedsAndBaths({
      ...tempBedsAndBaths,
      bathrooms: currentBathrooms,
    });
  };

  const BedroomButton = ({ bedroom }: { bedroom: string }) => {
    const isSelected = tempBedsAndBaths.bedrooms.includes(bedroom);

    return (
      <BrokerButton
        testID={`bedroom-${bedroom.toLowerCase()}`}
        title={bedroom}
        variant="selection-secondary"
        size="md"
        selected={isSelected}
        onPress={() => toggleBedroom(bedroom)}
        accessibilityLabel={`${
          isSelected ? "Deselect" : "Select"
        } ${bedroom} bedroom${
          bedroom !== "Studio" && bedroom !== "1" ? "s" : ""
        }`}
        styleOverrides={{
          paddingY: 8,
          paddingX: 16,
        }}
      />
    );
  };

  const BathroomButton = ({ bathroom }: { bathroom: string }) => {
    const isSelected = tempBedsAndBaths.bathrooms.includes(bathroom);

    return (
      <BrokerButton
        testID={`bathroom-${bathroom.toLowerCase().replace("+", "plus")}`}
        title={bathroom}
        variant="selection-secondary"
        size="md"
        selected={isSelected}
        onPress={() => toggleBathroom(bathroom)}
        accessibilityLabel={`${
          isSelected ? "Deselect" : "Select"
        } ${bathroom} bathroom${bathroom !== "1" ? "s" : ""}`}
        styleOverrides={{
          paddingY: 8,
          paddingX: 16,
        }}
      />
    );
  };

  const hasAnySelection =
    tempBedsAndBaths.bedrooms.length > 0 ||
    tempBedsAndBaths.bathrooms.length > 0;

  return (
    <ModalLayout
      testID="beds-baths-modal"
      visible={visible}
      onClose={onClose}
      maxHeight={0.8}
      header={
        <View className="flex-row justify-between items-center">
          <Text className="text-xl font-semibold" style={{ color: colors.palette.neutral[950] }}>Beds & Baths</Text>
          <TouchableOpacity
            onPress={onClose}
            className="p-2 -mr-2"
            accessibilityLabel="Close beds and baths filter"
          >
            <X size={24} color={colors.palette.neutral[500]} />
          </TouchableOpacity>
        </View>
      }
      showResultsButton={{
        title:
          dynamicPropertyCount === 0
            ? "No properties available"
            : `Show ${dynamicPropertyCount.toLocaleString()} properties`,
        onPress: handleApply,
        disabled: dynamicPropertyCount === 0,
        accessibilityLabel:
          dynamicPropertyCount === 0
            ? "No properties available for current beds and baths selection"
            : `Apply beds and baths filter and show ${dynamicPropertyCount} properties`,
      }}
      clearButton={
        hasAnySelection
          ? {
              title: "Clear",
              onPress: handleClear,
              accessibilityLabel: "Clear beds and baths selection",
            }
          : undefined
      }
    >
      {/* Bedrooms Section */}
      <View className="mb-8">
        <View className="flex-row items-center mb-4">
          <View className="mr-3">
            {/* Bed Icon placeholder - you can replace with actual icon */}
            <Text className="text-lg">🛏️</Text>
          </View>
          <Text className="text-lg font-semibold" style={{ color: colors.palette.neutral[950] }}>Bedrooms</Text>
        </View>

        <View className="flex-row flex-wrap gap-2">
          {BEDROOM_OPTIONS.map((bedroom) => (
            <BedroomButton key={bedroom} bedroom={bedroom} />
          ))}
        </View>
      </View>

      {/* Bathrooms Section */}
      <View>
        <View className="flex-row items-center mb-4">
          <View className="mr-3">
            {/* Bath Icon placeholder - you can replace with actual icon */}
            <Text className="text-lg">🚿</Text>
          </View>
          <Text className="text-lg font-semibold" style={{ color: colors.palette.neutral[950] }}>Bathrooms</Text>
        </View>

        <View className="flex-row flex-wrap gap-2">
          {BATHROOM_OPTIONS.map((bathroom) => (
            <BathroomButton key={bathroom} bathroom={bathroom} />
          ))}
        </View>
      </View>
    </ModalLayout>
  );
}
