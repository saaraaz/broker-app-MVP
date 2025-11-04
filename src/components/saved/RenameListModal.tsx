import React, { useState, useRef, useEffect } from "react";
import { View, Text, TextInput, Alert } from "react-native";
import { colors } from "@/src/theme/tokens";
import { useSavedStore } from "@/src/stores/savedStore";
import ModalLayout from "@/src/components/ModalLayout";

interface RenameListModalProps {
  visible: boolean;
  onClose: () => void;
  listId: string;
  currentName: string;
  onRenamed?: () => void;
}

export default function RenameListModal({
  visible,
  onClose,
  listId,
  currentName,
  onRenamed,
}: RenameListModalProps) {
  const [listName, setListName] = useState(currentName);
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<TextInput>(null);
  const { renameList } = useSavedStore();

  // Reset to current name when modal opens
  useEffect(() => {
    if (visible) {
      setListName(currentName);
      setIsFocused(false);
    }
  }, [visible, currentName]);

  const handleSave = () => {
    const trimmedName = listName.trim();

    if (trimmedName.length === 0) {
      Alert.alert("Error", "List name cannot be empty");
      return;
    }

    if (trimmedName === currentName) {
      // No change
      onClose();
      return;
    }

    renameList(listId, trimmedName);
    onRenamed?.();
    onClose();
  };

  const handleClose = () => {
    onClose();
  };

  const isSaveDisabled = listName.trim().length === 0;
  const characterCount = listName.length;
  const maxCharacters = 50;

  return (
    <ModalLayout
      testID="rename-list-modal"
      visible={visible}
      onClose={handleClose}
      title="Rename"
      showFooter={true}
      showResultsButton={{
        title: "Save",
        onPress: handleSave,
        accessibilityLabel: "Save list name",
        disabled: isSaveDisabled,
      }}
      clearButton={{
        title: "Cancel",
        onPress: handleClose,
        accessibilityLabel: "Cancel rename",
      }}
    >
      <View className="px-4 py-6">
        <View className="relative">
          <TextInput
            testID="rename-list-name-input"
            ref={inputRef}
            value={listName}
            onChangeText={setListName}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="List name"
            placeholderTextColor={colors.semantic.text.secondary}
            className="rounded-lg px-4 py-4 font-body text-base"
            style={{ backgroundColor: colors.semantic.background.inverse }}
            style={{
              borderWidth: 1,
              borderColor: isFocused ? colors.semantic.border.focused : colors.palette.neutral[300],
              color: colors.palette.neutral[950],
            }}
            maxLength={maxCharacters}
            accessibilityLabel="List name input"
            autoFocus
            selectTextOnFocus
          />

          {/* Character count */}
          <Text className="font-body text-sm mt-2 text-right" style={{ color: colors.semantic.text.secondary }}>
            {characterCount}/{maxCharacters} characters
          </Text>
        </View>
      </View>
    </ModalLayout>
  );
}
