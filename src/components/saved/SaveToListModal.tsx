import React, { useState, useEffect } from "react";
import { View, Text, Pressable, Image } from "react-native";
import { Plus, Check, Heart } from "lucide-react-native";
import { colors } from "@/src/theme/tokens";
import { useSavedStore, SavedList } from "@/src/stores/savedStore";
import { Property } from "@/src/types";
import ModalLayout from "@/src/components/ModalLayout";

interface SaveToListModalProps {
  visible: boolean;
  onClose: () => void;
  property: Property | null;
  onSave: (listId: string) => void;
}

export default function SaveToListModal({
  visible,
  onClose,
  onSave,
}: SaveToListModalProps) {
  const { savedLists, defaultListId, openCreateListModal } = useSavedStore();
  const [selectedListId, setSelectedListId] = useState<string | null>(null);

  // Set the default list as selected when modal opens
  useEffect(() => {
    if (visible && savedLists.length > 0) {
      // Priority 1: Use defaultListId if it exists and is valid
      if (
        defaultListId &&
        savedLists.some((list) => list.id === defaultListId)
      ) {
        setSelectedListId(defaultListId);
      } else {
        // Priority 2: Use most recently modified list
        const sortedLists = [...savedLists].sort((a, b) => {
          // Get the most recent property save date for each list
          const getLastActivityDate = (list: SavedList) => {
            if (list.properties.length === 0) {
              // No properties, use creation date
              return list.createdAt instanceof Date
                ? list.createdAt
                : new Date(list.createdAt);
            }
            // Get the most recent savedAt date from properties
            const mostRecentProperty = list.properties.reduce(
              (latest, prop) => {
                const propDate =
                  prop.savedAt instanceof Date
                    ? prop.savedAt
                    : new Date(prop.savedAt);
                const latestDate =
                  latest instanceof Date ? latest : new Date(latest);
                return propDate > latestDate ? propDate : latestDate;
              },
              list.properties[0].savedAt
            );

            return mostRecentProperty instanceof Date
              ? mostRecentProperty
              : new Date(mostRecentProperty);
          };

          const dateA = getLastActivityDate(a);
          const dateB = getLastActivityDate(b);
          return dateB.getTime() - dateA.getTime();
        });
        setSelectedListId(sortedLists[0].id);
      }
    } else if (!visible) {
      setSelectedListId(null);
    }
  }, [visible, savedLists, defaultListId]);

  const handleListSelect = (listId: string) => {
    setSelectedListId(listId);
  };

  const handleDone = () => {
    if (selectedListId) {
      onSave(selectedListId);
      setSelectedListId(null);
      onClose();
    }
  };

  const handleClose = () => {
    setSelectedListId(null);
    onClose();
  };

  const renderListItem = ({ item }: { item: SavedList }) => {
    const thumbnails = useSavedStore.getState().getRecentThumbnails(item.id, 1);
    const isSelected = selectedListId === item.id;
    const hasProperties = item.properties.length > 0;

    return (
      <Pressable
        testID={`save-to-list-item-${item.id}`}
        onPress={() => handleListSelect(item.id)}
        className="flex-row items-center px-4 py-4"
        style={{ borderBottomWidth: 1, borderBottomColor: colors.palette.neutral[100] }}
        accessibilityRole="button"
        accessibilityLabel={`Select ${item.name} list`}
      >
        {/* Thumbnail */}
        <View className="w-16 h-16 mr-4 rounded-lg overflow-hidden" style={{ backgroundColor: colors.palette.neutral[100] }}>
          {hasProperties && thumbnails.length > 0 ? (
            <Image
              source={{ uri: thumbnails[0].images[0] }}
              className="w-full h-full"
              resizeMode="cover"
            />
          ) : (
            <View className="w-full h-full items-center justify-center" style={{ backgroundColor: colors.palette.neutral[200] }}>
              <Heart size={24} color={colors.semantic.text.secondary} />
            </View>
          )}
        </View>

        {/* List Info */}
        <View className="flex-1">
          <Text className="font-body text-base font-semibold" style={{ color: colors.palette.neutral[800] }}>
            {item.name}
          </Text>
          <Text className="font-body text-sm mt-1" style={{ color: colors.palette.neutral[500] }}>
            {item.properties.length === 0
              ? "No properties"
              : `${item.properties.length} propert${
                  item.properties.length === 1 ? "y" : "ies"
                }`}
          </Text>
        </View>

        {/* Selection indicator */}
        {isSelected && (
          <View className="w-8 h-8 rounded-full items-center justify-center" style={{ backgroundColor: colors.palette.info }}>
            <Check size={16} color="white" />
          </View>
        )}
      </Pressable>
    );
  };

  return (
    <>
      <ModalLayout
        testID="save-to-list-modal"
        visible={visible}
        onClose={handleClose}
        title="Save to list"
        showResultsButton={{
          title: "Done",
          onPress: handleDone,
          disabled: !selectedListId,
          accessibilityLabel: "Save property to selected list",
        }}
        positioning="bottom-sheet"
        maxHeight={0.8}
      >
        {/* Create new list option */}
        <Pressable
          onPress={openCreateListModal}
          className="flex-row items-center px-4 py-4 -mx-6 mb-4"
          style={{
            borderBottomWidth: 1,
            borderBottomColor: colors.palette.neutral[200],
            backgroundColor: colors.palette.neutral[50]
          }}
          accessibilityRole="button"
          accessibilityLabel="Create a new list"
        >
          <View className="w-16 h-16 mr-4 rounded-lg items-center justify-center" style={{ backgroundColor: colors.palette.neutral[200] }}>
            <Plus size={24} color={colors.semantic.text.secondary} />
          </View>
          <Text className="flex-1 font-body text-base font-medium" style={{ color: colors.palette.neutral[700] }}>
            Create a new list
          </Text>
        </Pressable>

        {/* Existing lists */}
        <View className="-mx-6">
          {savedLists.map((item) => (
            <View key={`${item.id}-${selectedListId === item.id}`}>
              {renderListItem({ item })}
            </View>
          ))}
        </View>
      </ModalLayout>
    </>
  );
}
