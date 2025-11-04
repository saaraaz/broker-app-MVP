import React, { useState, useRef, useEffect } from "react";
import { View, Text, TextInput } from "react-native";
import { colors } from "@/src/theme/tokens";
import { useSavedStore } from "@/src/stores/savedStore";
import ModalLayout from "@/src/components/ModalLayout";

interface CreateListModalProps {
  visible: boolean;
  onClose: () => void;
  onListCreated?: (listId: string) => void;
}

export default function CreateListModal({
  visible,
  onClose,
  onListCreated,
}: CreateListModalProps) {
  const [listName, setListName] = useState("My properties"); // Default suggested name
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<TextInput>(null);
  const { createList } = useSavedStore();

  // Reset to default state when modal opens
  useEffect(() => {
    if (visible) {
      setListName("My properties");
      setIsFocused(false);
    }
  }, [visible]);

  const handleCreate = () => {
    if (listName.trim().length === 0) return;

    const newList = createList(listName.trim());
    onListCreated?.(newList.id);
    onClose();
  };

  const handleClose = () => {
    onClose();
  };

  const isCreateDisabled = listName.trim().length === 0;
  const characterCount = listName.length;
  const maxCharacters = 50;

  return (
    <ModalLayout
      testID="create-list-modal"
      visible={visible}
      onClose={handleClose}
      title="Create a new list"
      showFooter={true}
      showResultsButton={{
        title: "Create",
        onPress: handleCreate,
        accessibilityLabel: "Create new list",
        disabled: isCreateDisabled,
      }}
    >
      <View className="px-4 py-6">
        <Text className="font-body text-base mb-4" style={{ color: colors.palette.neutral[950] }}>List name</Text>

        <View className="relative">
          <TextInput
            testID="create-list-name-input"
            ref={inputRef}
            value={listName}
            onChangeText={setListName}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="My properties"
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
