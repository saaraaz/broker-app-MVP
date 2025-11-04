import React, { useState, useEffect, useMemo } from "react";
import { View, Text, TouchableOpacity, Switch } from "react-native";
import { X } from "lucide-react-native";
import ModalLayout from "@/src/components/ModalLayout";
import BrokerButton from "@/src/components/BrokerButton";
import { colors } from "@/src/theme/tokens";

import { usePropertiesForCategoryModal } from "@/src/hooks/useFilters";

type CategoryType = "Rent" | "Buy" | "New projects";

interface CategoryModalProps {
  visible: boolean;
  onClose: () => void;
  onApply: (category: CategoryType, viewCommercialOnly: boolean) => void;
  selectedCategory: CategoryType;
  viewCommercialOnly?: boolean;
  propertyCount: number;
}

export default function CategoryModal({
  visible,
  onClose,
  onApply,
  selectedCategory,
  viewCommercialOnly = false,
}: CategoryModalProps) {
  // Get properties filtered by ALL other filters (except category)
  const propertiesForModal = usePropertiesForCategoryModal();

  const [tempSelectedCategory, setTempSelectedCategory] =
    useState<CategoryType>(selectedCategory);
  const [tempViewCommercialOnly, setTempViewCommercialOnly] =
    useState(viewCommercialOnly);

  // Reset temp state when modal opens or props change
  useEffect(() => {
    setTempSelectedCategory(selectedCategory);
    setTempViewCommercialOnly(viewCommercialOnly);
  }, [selectedCategory, viewCommercialOnly, visible]);

  // Calculate property count using Equal Filter Treatment
  const dynamicPropertyCount = useMemo(() => {
    let filtered = propertiesForModal; // Already filtered by all OTHER active filters!

    // Filter based on temp category selection
    if (tempSelectedCategory === "New projects") {
      // Show only new projects
      filtered = filtered.filter(
        (property) => property.propertyStatus === "New projects"
      );
    }
    // For "Buy" and "Rent", show all properties for now
    // (Rent functionality can be added later)

    return filtered.length;
  }, [tempSelectedCategory, tempViewCommercialOnly, propertiesForModal]);

  const handleApply = () => {
    onApply(tempSelectedCategory, tempViewCommercialOnly);
    onClose();
  };

  const categories: CategoryType[] = ["Rent", "Buy", "New projects"];

  const CategoryButton = ({ category }: { category: CategoryType }) => {
    const isSelected = tempSelectedCategory === category;
    const isDisabled = category === "Rent"; // Disable Rent for now

    return (
      <BrokerButton
        testID={`category-${category.toLowerCase().replace(/\s+/g, "-")}`}
        title={category}
        variant="selection-secondary"
        size="md"
        selected={isSelected}
        disabled={isDisabled}
        onPress={() => setTempSelectedCategory(category)}
        accessibilityLabel={`Select ${category}`}
        styleOverrides={{
          paddingY: 4,
        }}
      />
    );
  };

  return (
    <ModalLayout
      testID="category-modal"
      visible={visible}
      onClose={onClose}
      header={
        <View className="flex-row justify-between items-center">
          <Text className="text-xl font-semibold" style={{ color: colors.palette.neutral[950] }}>Category</Text>
          <TouchableOpacity
            onPress={onClose}
            className="p-2 -mr-2"
            accessibilityLabel="Close category filter"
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
            ? "No properties available for current category"
            : `Apply category filter and show ${dynamicPropertyCount} properties`,
      }}
    >
      {/* Category Selection */}
      <View className="mb-6">
        <View className="flex-row gap-3 justify-center">
          {categories.map((category) => (
            <CategoryButton key={category} category={category} />
          ))}
        </View>
      </View>

      {/* Commercial Properties Toggle */}
      <View className="flex-row justify-between items-center">
        <Text className="text-base font-medium" style={{ color: colors.palette.neutral[950] }}>
          View commercial properties only
        </Text>
        <Switch
          testID="commercial-only-toggle"
          value={tempViewCommercialOnly}
          onValueChange={setTempViewCommercialOnly}
          trackColor={{
            false: colors.palette.neutral[300],
            true: colors.semantic.surface.selected,
          }}
          thumbColor={tempViewCommercialOnly ? colors.semantic.interactive.default : colors.semantic.text.primary}
          disabled={true} // Disabled for now as requested
          accessibilityLabel="Toggle commercial properties only"
        />
      </View>
    </ModalLayout>
  );
}
