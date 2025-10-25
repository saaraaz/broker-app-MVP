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
        <Text className="text-navy font-body text-base mb-4">List name</Text>

        <View className="relative">
          <TextInput
            testID="create-list-name-input"
            ref={inputRef}
            value={listName}
            onChangeText={setListName}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="My properties"
            placeholderTextColor={colors.muted}
            className="bg-white rounded-lg px-4 py-4 font-body text-base"
            style={{
              borderWidth: 1,
              borderColor: isFocused ? colors.blue : colors["gray-300"],
              color: colors.navy,
            }}
            maxLength={maxCharacters}
            accessibilityLabel="List name input"
          />

          {/* Character count */}
          <Text className="text-muted font-body text-sm mt-2 text-right">
            {characterCount}/{maxCharacters} characters
          </Text>
        </View>
      </View>
    </ModalLayout>
  );
}
