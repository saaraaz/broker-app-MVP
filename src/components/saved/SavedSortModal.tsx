import React, { RefObject } from "react";
import { Text, View, Pressable } from "react-native";
import { Check } from "lucide-react-native";
import ModalLayout from "@/src/components/ModalLayout";
import { colors } from "@/src/theme/tokens";
import { SavedSortOption, SAVED_SORT_OPTIONS } from "@/src/stores/savedStore";

interface SavedSortModalProps {
  visible: boolean;
  onClose: () => void;
  currentSort: SavedSortOption;
  onSortSelect: (sortOption: SavedSortOption) => void;
  anchorRef?: RefObject<View | null>;
}

export default function SavedSortModal({
  visible,
  onClose,
  currentSort,
  onSortSelect,
  anchorRef,
}: SavedSortModalProps) {
  const handleSortSelect = (selectedSort: SavedSortOption) => {
    onSortSelect(selectedSort);
    onClose();
  };

  return (
    <ModalLayout
      testID="saved-sort-modal"
      visible={visible}
      onClose={onClose}
      positioning="dropdown"
      showHeader={false}
      showFooter={false}
      anchorRef={anchorRef}
    >
      <View className="px-4 py-6">
        {SAVED_SORT_OPTIONS.map((option, index) => {
          const isSelected = currentSort === option;
          return (
            <View key={option}>
              <Pressable
                testID={`saved-sort-${option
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
              {index < SAVED_SORT_OPTIONS.length - 1 && (
                <View className="h-px" style={{ backgroundColor: colors.palette.neutral[200] }} />
              )}
            </View>
          );
        })}
      </View>
    </ModalLayout>
  );
}
