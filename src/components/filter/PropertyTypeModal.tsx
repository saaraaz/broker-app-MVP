import React, { useState, useEffect, useMemo } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { X } from "lucide-react-native";
import ModalLayout from "@/src/components/ModalLayout";
import BrokerButton from "@/src/components/BrokerButton";
import { colors } from "@/src/theme/tokens";
import { PropertyType } from "@/src/types";

import { useFilterStore } from "@/src/stores/filterStore";
import { usePropertiesForPropertyTypeModal } from "@/src/hooks/useFilters";

interface PropertyTypeModalProps {
  visible: boolean;
  onClose: () => void;
}

export default function PropertyTypeModal({
  visible,
  onClose,
}: PropertyTypeModalProps) {
  const { propertyType, setPropertyType } = useFilterStore();
  const propertiesForModal = usePropertiesForPropertyTypeModal(); // Gets properties filtered by ALL other filters except propertyType

  const [tempSelectedType, setTempSelectedType] = useState<PropertyType | null>(
    propertyType
  );

  // Reset temp state when modal opens or store state changes
  useEffect(() => {
    setTempSelectedType(propertyType);
  }, [propertyType, visible]);

  // All available property types arranged in rows
  const propertyTypeRows: PropertyType[][] = [
    ["Apartment", "Villa", "Townhouse"],
    ["Penthouse", "Compound", "Duplex"],
    ["Full Floor", "Half Floor", "Whole Building"],
    ["Land", "Bulk Rent Unit", "Bulk Sale Unit"],
    ["Bungalow", "Hotel & Hotel Apartment"],
  ];

  // Calculate property count based on temp selection
  const dynamicPropertyCount = useMemo(() => {
    let filtered = propertiesForModal; // Already filtered by all OTHER filters!

    // Filter based on temp property type selection
    if (tempSelectedType) {
      filtered = filtered.filter(
        (property) => property.propertyType === tempSelectedType
      );
    }

    return filtered.length;
  }, [tempSelectedType, propertiesForModal]);

  const handleApply = () => {
    setPropertyType(tempSelectedType);
    onClose();
  };

  const handleClear = () => {
    setTempSelectedType(null);
  };

  const selectPropertyType = (propertyType: PropertyType) => {
    if (tempSelectedType === propertyType) {
      // Deselect if clicking the same type
      setTempSelectedType(null);
    } else {
      // Select the new type (exclusive selection)
      setTempSelectedType(propertyType);
    }
  };

  const PropertyTypeButton = ({
    propertyType,
  }: {
    propertyType: PropertyType;
  }) => {
    const isSelected = tempSelectedType === propertyType;

    return (
      <BrokerButton
        testID={`property-type-${propertyType
          .toLowerCase()
          .replace(/\s+/g, "-")}`}
        title={propertyType}
        variant="selection-secondary"
        size="md"
        selected={isSelected}
        onPress={() => selectPropertyType(propertyType)}
        accessibilityLabel={`${
          isSelected ? "Deselect" : "Select"
        } ${propertyType}`}
        styleOverrides={{
          paddingY: 4,
        }}
      />
    );
  };

  return (
    <ModalLayout
      testID="property-type-modal"
      visible={visible}
      onClose={onClose}
      maxHeight={0.8}
      header={
        <View className="flex-row justify-between items-center">
          <Text className="text-xl font-semibold" style={{ color: colors.palette.neutral[950] }}>Property Type</Text>
          <TouchableOpacity
            onPress={onClose}
            className="p-2 -mr-2"
            accessibilityLabel="Close property type filter"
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
            ? "No properties available for current selection"
            : `Apply property type filter and show ${dynamicPropertyCount} properties`,
      }}
      clearButton={
        tempSelectedType
          ? {
              title: "Clear",
              onPress: handleClear,
              accessibilityLabel: "Clear property type selection",
            }
          : undefined
      }
    >
      {/* Property Type Selection - Multiple Rows */}
      <View>
        {propertyTypeRows.map((row, rowIndex) => (
          <View
            key={rowIndex}
            className="flex-row flex-wrap justify-start"
            style={{
              gap: 8, // 8px horizontal gap between buttons
              marginBottom: rowIndex < propertyTypeRows.length - 1 ? 8 : 0, // 16px between rows
            }}
          >
            {row.map((propertyType) => (
              <PropertyTypeButton
                key={propertyType}
                propertyType={propertyType}
              />
            ))}
          </View>
        ))}
      </View>
    </ModalLayout>
  );
}
