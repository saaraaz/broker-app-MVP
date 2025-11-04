import React, { useState, useRef, useMemo, useEffect } from "react";
import {
  SafeAreaView,
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Alert,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { ChevronLeft, ArrowUpDown, MoreHorizontal } from "lucide-react-native";
import { router, useLocalSearchParams } from "expo-router";
import { colors } from "@/src/theme/tokens";
import { useSavedStore, SavedSortOption } from "@/src/stores/savedStore";
import PropertyCard from "@/src/components/PropertyCard";
import { Property } from "@/src/types";
import {
  SavedSortModal,
  ListOptionsModal,
  RenameListModal,
  MovePropertyMenu,
  SaveToListModal,
} from "@/src/components/saved";
import BrokerButton from "@/src/components/BrokerButton";
import Toast from "@/src/components/Toast";

export default function ListDetailScreen() {
  const { listId, listName } = useLocalSearchParams();
  const { savedLists, removeProperty, deleteList, moveProperty } =
    useSavedStore();
  const [currentSort, setCurrentSort] =
    useState<SavedSortOption>("Recently saved");
  const [isSortModalVisible, setSortModalVisible] = useState(false);
  const [isOptionsMenuVisible, setOptionsMenuVisible] = useState(false);
  const [isRenameModalVisible, setRenameModalVisible] = useState(false);
  const [isMoveMenuVisible, setMoveMenuVisible] = useState(false);
  const [isMoveToListModalVisible, setMoveToListModalVisible] = useState(false);
  const [propertyToMove, setPropertyToMove] = useState<Property | null>(null);
  const [toastMessage, setToastMessage] = useState("");
  const [showToast, setShowToast] = useState(false);
  const sortButtonRef = useRef<View>(null);
  const menuButtonRef = useRef<View>(null);
  const moveButtonRef = useRef<View>(null);

  const currentList = savedLists.find((list) => list.id === listId);

  const sortedProperties = useMemo(() => {
    if (!currentList) return [];

    const properties = [...currentList.properties];
    switch (currentSort) {
      case "Recently saved":
        return properties.sort((a, b) => {
          const dateA =
            a.savedAt instanceof Date ? a.savedAt : new Date(a.savedAt);
          const dateB =
            b.savedAt instanceof Date ? b.savedAt : new Date(b.savedAt);
          return dateB.getTime() - dateA.getTime();
        });
      case "Listing date by newest":
        return properties.sort(
          (a, b) => a.property.listedDaysAgo - b.property.listedDaysAgo
        );
      case "Price (low to high)":
        return properties.sort(
          (a, b) => a.property.priceAED - b.property.priceAED
        );
      case "Price (high to low)":
        return properties.sort(
          (a, b) => b.property.priceAED - a.property.priceAED
        );
      default:
        return properties;
    }
  }, [currentList, currentSort]);

  // Navigate to empty-list screen when all properties are removed
  useEffect(() => {
    if (currentList && sortedProperties.length === 0) {
      // Replace the current screen with empty-list
      router.replace({
        pathname: "/saved/empty-list",
        params: { listId: currentList.id, listName: currentList.name },
      });
    }
  }, [sortedProperties.length, currentList]);

  const handlePropertyPress = () => {
    // TODO: Navigate to property details
  };

  const handleHeartPress = (property: Property) => {
    if (currentList) {
      removeProperty(property.id, currentList.id);
    }
  };

  const handleSortSelect = (sortOption: SavedSortOption) => {
    setCurrentSort(sortOption);
    setSortModalVisible(false);
  };

  const handleRename = () => {
    setRenameModalVisible(true);
  };

  const handleDelete = () => {
    const listNameStr = currentList?.name || (listName as string);

    Alert.alert(
      "Delete list",
      `"${listNameStr}" list and all properties inside it will be deleted. Would you like to continue?`,
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            if (listId) {
              deleteList(listId as string);
              setToastMessage("List is deleted");
              setShowToast(true);
              // Navigate back after a short delay
              setTimeout(() => {
                router.back();
              }, 500);
            }
          },
        },
      ]
    );
  };

  const handleRenamed = () => {
    setToastMessage("List name is updated");
    setShowToast(true);
  };

  const handleMovePress = (property: Property) => {
    setPropertyToMove(property);
    setMoveMenuVisible(true);
  };

  const handleMoveToList = () => {
    setMoveToListModalVisible(true);
  };

  const handlePropertyMoved = (targetListId: string) => {
    if (propertyToMove && currentList && targetListId !== currentList.id) {
      moveProperty(propertyToMove.id, currentList.id, targetListId);
      setMoveToListModalVisible(false);
      setPropertyToMove(null);
      setToastMessage("Property moved to another list");
      setShowToast(true);
    } else {
      // If same list, just close the modal
      setMoveToListModalVisible(false);
      setPropertyToMove(null);
    }
  };

  if (!currentList) {
    return (
      <SafeAreaView className="flex-1" style={{ backgroundColor: colors.semantic.background.inverse }}>
        <StatusBar style="dark" backgroundColor={colors.white} />
        <View className="flex-1 items-center justify-center">
          <Text className="font-body" style={{ color: colors.palette.neutral[500] }}>List not found</Text>
        </View>
      </SafeAreaView>
    );
  }

  const renderProperty = ({
    item,
  }: {
    item: { property: Property; savedAt: Date };
  }) => (
    <PropertyCard
      testID={`saved-property-card-${item.property.id}`}
      property={item.property}
      onPress={handlePropertyPress}
      onHeartPress={handleHeartPress}
      onMovePress={handleMovePress}
      isSaved={true}
      showMoveButton={true}
      moveButtonRef={moveButtonRef}
    />
  );

  return (
    <SafeAreaView className="flex-1" style={{ backgroundColor: colors.semantic.background.inverse }}>
      <StatusBar style="dark" backgroundColor={colors.white} />

      {/* Header - Similar to empty-list.tsx */}
      <View className="px-4 py-4" style={{ backgroundColor: colors.semantic.background.inverse }}>
        <View className="flex-row items-center justify-between">
          <BrokerButton
            testID="back-button"
            title="Back"
            variant="action-secondary"
            size="lg"
            leftIcon={<ChevronLeft size={18} color={colors.gold} />}
            onPress={() => router.back()}
            accessibilityLabel="Go back"
            styleOverrides={{
              paddingX: 0,
              paddingY: 0,
            }}
          />
          <Text className="font-display text-xl font-semibold" style={{ color: colors.palette.neutral[800] }}>
            {currentList?.name || listName}
          </Text>
          <View ref={menuButtonRef}>
            <TouchableOpacity
              testID="list-options-button"
              onPress={() => setOptionsMenuVisible(true)}
              className="p-2 -mr-2"
              accessibilityLabel="List options"
            >
              <MoreHorizontal size={24} color={colors.gray} />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Content Area - Similar to empty-list.tsx structure */}
      <View className="flex-1" style={{ backgroundColor: colors.palette.neutral[50] }}>
        {/* Sort Button */}
        <View className="flex-row justify-end px-4 pt-4 pb-4">
          <View ref={sortButtonRef}>
            <BrokerButton
              testID="list-sort-button"
              title={currentSort}
              variant="action-primary"
              size="md"
              rightIcon={<ArrowUpDown size={16} color="white" />}
              onPress={() => setSortModalVisible(true)}
              accessibilityLabel={`Sort options - currently sorted by ${currentSort}`}
            />
          </View>
        </View>

        {/* Properties List */}
        {sortedProperties.length === 0 ? (
          <View className="flex-1 items-center justify-center px-8">
            <Text className="font-body text-lg text-center" style={{ color: colors.palette.neutral[500] }}>
              No properties saved yet
            </Text>
            <Text className="font-body text-base text-center mt-2" style={{ color: colors.palette.neutral[400] }}>
              Start browsing to save your favorite properties
            </Text>
          </View>
        ) : (
          <FlatList
            data={sortedProperties}
            renderItem={renderProperty}
            keyExtractor={(item) => item.property.id}
            contentContainerStyle={{ paddingBottom: 24 }}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>

      {/* Sort Modal */}
      <SavedSortModal
        visible={isSortModalVisible}
        onClose={() => setSortModalVisible(false)}
        currentSort={currentSort}
        onSortSelect={handleSortSelect}
        anchorRef={sortButtonRef}
      />

      {/* List Options Menu */}
      <ListOptionsModal
        visible={isOptionsMenuVisible}
        onClose={() => setOptionsMenuVisible(false)}
        onRename={handleRename}
        onDelete={handleDelete}
        anchorRef={menuButtonRef}
      />

      {/* Rename Modal */}
      {currentList && (
        <RenameListModal
          visible={isRenameModalVisible}
          onClose={() => setRenameModalVisible(false)}
          listId={currentList.id}
          currentName={currentList.name}
          onRenamed={handleRenamed}
        />
      )}

      {/* Move Property Menu */}
      <MovePropertyMenu
        visible={isMoveMenuVisible}
        onClose={() => setMoveMenuVisible(false)}
        onMoveToList={handleMoveToList}
        anchorRef={moveButtonRef}
      />

      {/* Move To List Modal */}
      <SaveToListModal
        visible={isMoveToListModalVisible}
        onClose={() => {
          setMoveToListModalVisible(false);
          setPropertyToMove(null);
        }}
        property={propertyToMove}
        onSave={handlePropertyMoved}
      />

      {/* Toast */}
      <Toast
        visible={showToast}
        message={toastMessage}
        onHide={() => setShowToast(false)}
      />
    </SafeAreaView>
  );
}
