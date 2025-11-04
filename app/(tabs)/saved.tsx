import React, { useState } from "react";
import { SafeAreaView, View, Text, Pressable, FlatList } from "react-native";
import { StatusBar } from "expo-status-bar";
import { Plus } from "lucide-react-native";
import { router } from "expo-router";
import { colors } from "@/src/theme/tokens";
import { useSavedStore, SavedList } from "@/src/stores/savedStore";
import { PropertyThumbnailGrid } from "@/src/components/saved";

export default function SavedScreen() {
  const { savedLists, openCreateListModal } = useSavedStore();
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
            testID={`saved-list-${item.id}`}
            onPress={() => handleListPress(item)}
            className="flex-1 rounded-xl shadow-sm"
            style={{ backgroundColor: colors.semantic.background.inverse }}
            accessibilityRole="button"
            accessibilityLabel={`${item.name} list with ${propertyCount} properties`}
          >
            <PropertyThumbnailGrid thumbnails={thumbnails} />
          </Pressable>
        </View>

        <View className="mt-2">
          <Text
            className="font-body text-base font-semibold text-center"
            style={{ color: colors.palette.neutral[800] }}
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
          testID="create-new-list-button"
          onPress={openCreateListModal}
          className="flex-1 rounded-xl shadow-sm items-center justify-center p-4"
          style={{ backgroundColor: colors.semantic.background.inverse }}
          accessibilityRole="button"
          accessibilityLabel="Create a new list"
        >
          <Plus
            size={24}
            color={colors.semantic.interactive.default}
            className="mb-3"
          />
          <Text
            className="font-body text-base font-medium text-center"
            style={{ color: colors.semantic.interactive.default }}
          >
            Create a new list
          </Text>
        </Pressable>
      </View>
    </View>
  );

  return (
    <SafeAreaView
      className="flex-1"
      style={{ backgroundColor: colors.palette.neutral[50] }}
    >
      <StatusBar style="dark" backgroundColor={colors.palette.neutral[50]} />
      {/* Tab Headers */}
      <View className="flex-row mx-4 mt-4 mb-6">
        <View
          className="flex-1 flex-row rounded-lg p-1"
          style={{ backgroundColor: colors.palette.neutral[200] }}
        >
          <Pressable
            testID="saved-properties-tab"
            onPress={() => setSelectedTab("saved")}
            className="flex-1 py-3 px-4 rounded-md"
            style={{
              backgroundColor: selectedTab === "saved" ? colors.semantic.background.inverse : 'transparent',
              ...(selectedTab === "saved" && {
                shadowColor: "#000",
                shadowOpacity: 0.1,
                shadowRadius: 2,
                shadowOffset: { width: 0, height: 1 },
                elevation: 1,
              })
            }}
            accessibilityRole="tab"
            accessibilityState={{ selected: selectedTab === "saved" }}
          >
            <Text
              className="text-center font-body font-medium"
              style={{
                color: selectedTab === "saved" ? colors.palette.neutral[800] : colors.palette.neutral[500]
              }}
            >
              Saved properties
            </Text>
          </Pressable>
          <Pressable
            testID="search-alerts-tab"
            onPress={() => {}} // Disabled for now
            className="flex-1 py-3 px-4 rounded-md opacity-50"
            style={{
              backgroundColor: selectedTab === "alerts" ? colors.semantic.background.inverse : 'transparent',
              ...(selectedTab === "alerts" && {
                shadowColor: "#000",
                shadowOpacity: 0.1,
                shadowRadius: 2,
                shadowOffset: { width: 0, height: 1 },
                elevation: 1,
              })
            }}
            accessibilityRole="tab"
            accessibilityState={{
              selected: selectedTab === "alerts",
              disabled: true,
            }}
            disabled={true}
          >
            <Text
              className="text-center font-body font-medium"
              style={{
                color: selectedTab === "alerts" ? colors.palette.neutral[800] : colors.palette.neutral[400]
              }}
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
            <Text className="font-body text-lg text-center" style={{ color: colors.semantic.text.secondary }}>
              Search alerts feature coming soon
            </Text>
            <Text className="font-body text-sm text-center mt-2" style={{ color: colors.palette.neutral[400] }}>
              This feature will be available in a future update
            </Text>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}
