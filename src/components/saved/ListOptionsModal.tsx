import React from "react";
import { View, Text, Pressable } from "react-native";
import { Edit2, Trash2 } from "lucide-react-native";
import { colors } from "@/src/theme/tokens";
import ModalLayout from "@/src/components/ModalLayout";

interface ListOptionsModalProps {
  visible: boolean;
  onClose: () => void;
  onRename: () => void;
  onDelete: () => void;
  anchorRef: React.RefObject<View | null>;
}

export default function ListOptionsModal({
  visible,
  onClose,
  onRename,
  onDelete,
  anchorRef,
}: ListOptionsModalProps) {
  const handleRename = () => {
    onClose();
    onRename();
  };

  const handleDelete = () => {
    onClose();
    onDelete();
  };

  return (
    <ModalLayout
      testID="list-options-modal"
      visible={visible}
      onClose={onClose}
      positioning="dropdown"
      anchorRef={anchorRef}
      showHeader={false}
      showFooter={false}
    >
      <View className="py-2">
        {/* Rename Option */}
        <Pressable
          testID="rename-list-option"
          onPress={handleRename}
          className="flex-row items-center px-4 py-3"
          accessibilityRole="button"
          accessibilityLabel="Rename list"
        >
          <Edit2 size={20} color={colors.navy} />
          <Text className="flex-1 font-body text-base ml-3" style={{ color: colors.palette.neutral[950] }}>
            Rename list
          </Text>
        </Pressable>

        {/* Delete Option */}
        <Pressable
          testID="delete-list-option"
          onPress={handleDelete}
          className="flex-row items-center px-4 py-3"
          accessibilityRole="button"
          accessibilityLabel="Delete list"
        >
          <Trash2 size={20} color={colors.semantic.text.error} />
          <Text className="flex-1 text-red font-body text-base ml-3">
            Delete list
          </Text>
        </Pressable>
      </View>
    </ModalLayout>
  );
}
