import React, { RefObject } from "react";
import { Text, View, Pressable } from "react-native";
import { Check } from "lucide-react-native";
import ModalLayout from "@/src/components/ModalLayout";
import { colors } from "@/src/theme/tokens";
import { SortOption, SORT_OPTIONS } from "@/src/types/sort";
import { useFilterStore } from "@/src/stores/filterStore";

interface SortModalProps {
  visible: boolean;
  onClose: () => void;
  anchorRef?: RefObject<View | null>;
}

export default function SortModal({
  visible,
  onClose,
  anchorRef,
}: SortModalProps) {
  const { sortBy, setSortBy } = useFilterStore();

  const handleSortSelect = (selectedSort: SortOption) => {
    setSortBy(selectedSort);
    onClose();
  };

  return (
    <ModalLayout
      testID="sort-modal"
      visible={visible}
      onClose={onClose}
      positioning="dropdown"
      showHeader={false}
      showFooter={false}
      anchorRef={anchorRef}
    >
      <View className="px-4 py-6">
        {SORT_OPTIONS.map((option, index) => {
          const isSelected = sortBy === option;

          return (
            <View key={option}>
              <Pressable
                testID={`sort-option-${option
                  .toLowerCase()
                  .replace(/\s+/g, "-")
                  .replace(/\(/g, "")
                  .replace(/\)/g, "")}`}
                className="flex-row items-center justify-between py-4"
                onPress={() => handleSortSelect(option)}
                accessibilityRole="button"
                accessibilityLabel={`Sort by ${option}`}
              >
                <Text
                  className="text-lg font-body"
                  style={{
                    color: isSelected ? colors.semantic.interactive.default : colors.palette.neutral[950]
                  }}
                >
                  {option}
                </Text>
                {isSelected && <Check size={20} color={colors.semantic.interactive.default} />}
              </Pressable>
              {/* Separator line (except for last item) */}
              {index < SORT_OPTIONS.length - 1 && (
                <View className="h-px" style={{ backgroundColor: colors.palette.neutral[200] }} />
              )}
            </View>
          );
        })}
      </View>
    </ModalLayout>
  );
}
