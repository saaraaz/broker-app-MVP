import React from "react";
import { View, Text, Pressable } from "react-native";
import { FolderInput } from "lucide-react-native";
import { colors } from "@/src/theme/tokens";
import ModalLayout from "@/src/components/ModalLayout";

interface MovePropertyMenuProps {
  visible: boolean;
  onClose: () => void;
  onMoveToList: () => void;
  anchorRef: React.RefObject<View | null>;
}

export default function MovePropertyMenu({
  visible,
  onClose,
  onMoveToList,
  anchorRef,
}: MovePropertyMenuProps) {
  const handleMove = () => {
    onClose();
    onMoveToList();
  };

  return (
    <ModalLayout
      testID="move-property-menu"
      visible={visible}
      onClose={onClose}
      positioning="dropdown"
      anchorRef={anchorRef}
      showHeader={false}
      showFooter={false}
    >
      <View className="py-2">
        {/* Move to another list Option */}
        <Pressable
          testID="move-to-list-option"
          onPress={handleMove}
          className="flex-row items-center px-4 py-3"
          accessibilityRole="button"
          accessibilityLabel="Move to another list"
        >
          <FolderInput size={20} color={colors.palette.neutral[950]} />
          <Text className="flex-1 font-body text-base ml-3" style={{ color: colors.palette.neutral[950] }}>
            Move to another list
          </Text>
        </Pressable>
      </View>
    </ModalLayout>
  );
}
