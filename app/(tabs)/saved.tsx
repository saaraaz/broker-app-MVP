import React, { useState } from "react";
import { SafeAreaView, View, Text, Pressable, FlatList } from "react-native";
import { StatusBar } from "expo-status-bar";
import { Plus } from "lucide-react-native";
import { router } from "expo-router";
import { colors } from "@/src/theme/tokens";
import { useSavedStore, SavedList } from "@/src/stores/savedStore";
import { CreateListModal, PropertyThumbnailGrid } from "@/src/components/saved";

export default function SavedScreen() {
  const {
    savedLists,
    isCreateListModalVisible,
    openCreateListModal,
    closeCreateListModal,
  } = useSavedStore();
  const [selectedTab, setSelectedTab] = useState<"saved" | "alerts">("saved");

  const handleListPress = (list: SavedList) => {
    if (list.properties.length === 0) {
      // Navigate to empty list screen
      router.push({
        pathname: "/saved/empty-list",
        params: { listId: list.id, listName: list.name },
      });
    } else {
      // Navigate to list detail screen
      router.push({
        pathname: "/saved/list-detail",
        params: { listId: list.id, listName: list.name },
      });
    }
  };

  const renderGridItem = ({ item }: { item: SavedList | "create" }) => {
    if (item === "create") {
      return <CreateListCard />;
    }

    const thumbnails = useSavedStore.getState().getRecentThumbnails(item.id, 4);
    const propertyCount = item.properties.length;

    return (
      <View className="w-1/2 p-2">
        {/* Square Grid - maintains perfect aspect ratio */}
        <View className="aspect-square">
          <Pressable
            onPress={() => handleListPress(item)}
            className="flex-1 bg-white rounded-xl shadow-sm"
            accessibilityRole="button"
            accessibilityLabel={`${item.name} list with ${propertyCount} properties`}
          >
            <PropertyThumbnailGrid thumbnails={thumbnails} />
          </Pressable>
        </View>

        <View className="mt-2">
          <Text
            className="text-gray-800 font-body text-base font-semibold text-center"
            numberOfLines={1}
          >
            {item.name}
          </Text>
        </View>
      </View>
    );
  };

  const CreateListCard = () => (
    <View className="w-1/2 p-2">
      <View className="aspect-square">
        <Pressable
          onPress={openCreateListModal}
          className="flex-1 bg-white rounded-xl shadow-sm items-center justify-center p-4"
          accessibilityRole="button"
          accessibilityLabel="Create a new list"
        >
          <Plus size={24} color={colors.gold} className="mb-3" />
          <Text className="text-gold font-body text-base font-medium text-center">
            Create a new list
          </Text>
        </Pressable>
      </View>
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-cream">
      <StatusBar style="dark" backgroundColor={colors.cream} />
      {/* Tab Headers */}
      <View className="flex-row mx-4 mt-4 mb-6">
        <View className="flex-1 flex-row bg-gray-200 rounded-lg p-1">
          <Pressable
            onPress={() => setSelectedTab("saved")}
            className={`flex-1 py-3 px-4 rounded-md ${
              selectedTab === "saved" ? "bg-white shadow-sm" : ""
            }`}
            accessibilityRole="tab"
            accessibilityState={{ selected: selectedTab === "saved" }}
          >
            <Text
              className={`text-center font-body font-medium ${
                selectedTab === "saved" ? "text-gray-800" : "text-gray-500"
              }`}
            >
              Saved properties
            </Text>
          </Pressable>
          <Pressable
            onPress={() => {}} // Disabled for now
            className={`flex-1 py-3 px-4 rounded-md ${
              selectedTab === "alerts" ? "bg-white shadow-sm" : ""
            } opacity-50`}
            accessibilityRole="tab"
            accessibilityState={{
              selected: selectedTab === "alerts",
              disabled: true,
            }}
            disabled={true}
          >
            <Text
              className={`text-center font-body font-medium ${
                selectedTab === "alerts" ? "text-gray-800" : "text-gray-400"
              }`}
            >
              Search alerts
            </Text>
          </Pressable>
        </View>
      </View>

      {/* Tab Content */}
      <View className="flex-1">
        {selectedTab === "saved" ? (
          <FlatList
            data={["create", ...savedLists] as (SavedList | "create")[]}
            renderItem={renderGridItem}
            keyExtractor={(item) => (item === "create" ? "create" : item.id)}
            numColumns={2}
            contentContainerStyle={{
              paddingHorizontal: 16,
              paddingBottom: 24,
              flexGrow: 1,
            }}
            showsVerticalScrollIndicator={false}
            scrollEnabled={true}
            removeClippedSubviews={false}
            keyboardShouldPersistTaps="handled"
            bounces={true}
          />
        ) : (
          <View className="flex-1 items-center justify-center px-8">
            <Text className="text-muted font-body text-lg text-center">
              Search alerts feature coming soon
            </Text>
            <Text className="text-gray-400 font-body text-sm text-center mt-2">
              This feature will be available in a future update
            </Text>
          </View>
        )}
      </View>

      {/* Create List Modal */}
      <CreateListModal
        visible={isCreateListModalVisible}
        onClose={closeCreateListModal}
      />
    </SafeAreaView>
  );
}
