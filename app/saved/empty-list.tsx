import React, { useState, useRef } from "react";
import {
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  Alert,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { ChevronLeft, Search, MoreHorizontal } from "lucide-react-native";
import { router, useLocalSearchParams } from "expo-router";
import { colors } from "@/src/theme/tokens";
import { useSavedStore } from "@/src/stores/savedStore";
import BrokerButton from "@/src/components/BrokerButton";
import { ListOptionsModal, RenameListModal } from "@/src/components/saved";
import Toast from "@/src/components/Toast";

export default function EmptyListScreen() {
  const { listId, listName } = useLocalSearchParams();
  const { savedLists, deleteList, setDefaultList } = useSavedStore();
  const [isOptionsMenuVisible, setOptionsMenuVisible] = useState(false);
  const [isRenameModalVisible, setRenameModalVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [showToast, setShowToast] = useState(false);
  const menuButtonRef = useRef<View>(null);

  const currentList = savedLists.find((list) => list.id === listId);
  const currentListName = currentList?.name || (listName as string);

  const handleSearchNow = () => {
    // Set this list as the default before navigating
    if (listId && typeof listId === "string") {
      setDefaultList(listId);
    }
    // Navigate to the search screen
    router.push("/(tabs)/search");
  };

  const handleRename = () => {
    setRenameModalVisible(true);
  };

  const handleDelete = () => {
    Alert.alert(
      "Delete list",
      `"${currentListName}" list and all properties inside it will be deleted. Would you like to continue?`,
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

  return (
    <SafeAreaView className="flex-1" style={{ backgroundColor: colors.semantic.background.inverse }}>
      <StatusBar style="dark" backgroundColor={colors.white} />

      {/* Header - Similar to SearchModalLayout */}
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
            {currentListName}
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

      {/* Content Area - Similar to SearchModalLayout content structure */}
      <View className="flex-1" style={{ backgroundColor: colors.palette.neutral[50] }}>
        <View className="flex-1 items-center justify-center px-8">
          <View className="items-center mb-8">
            <View className="relative items-center justify-center mb-6">
              {/* Main icon with heart overlay */}
              <View className="rounded-full p-6 shadow-md relative" style={{ backgroundColor: colors.semantic.background.inverse, borderWidth: 1, borderColor: colors.semantic.interactive.default }}>
                <Search size={80} color={colors.gold} />
                {/* Heart overlay */}
                <View className="absolute inset-0 items-center justify-center">
                  <Text className="text-2xl" style={{ color: colors.semantic.interactive.default }}>♥</Text>
                </View>
              </View>
            </View>
          </View>

          <Text className="font-display text-xl font-semibold text-center mb-3" style={{ color: colors.palette.neutral[800] }}>
            Save your favorite homes
          </Text>

          <Text className="font-body text-lg text-center mb-8 leading-relaxed" style={{ color: colors.palette.neutral[600] }}>
            Save time and be organized.
          </Text>

          <BrokerButton
            testID="search-now-button"
            title="Search Now"
            variant="action-primary"
            size="lg"
            onPress={handleSearchNow}
            accessibilityLabel="Go to search screen"
            styleOverrides={{
              paddingX: 24,
              paddingY: 16,
            }}
          />
        </View>
      </View>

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

      {/* Toast */}
      <Toast
        visible={showToast}
        message={toastMessage}
        onHide={() => setShowToast(false)}
      />
    </SafeAreaView>
  );
}
