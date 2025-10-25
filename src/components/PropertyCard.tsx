import React, { memo, useState } from "react";
import { View, Text, Pressable, ScrollView, Dimensions } from "react-native";
import { Image } from "expo-image";
import {
  Heart,
  Bed,
  Bath,
  Square,
  Camera,
  MapPin,
  MoreHorizontal,
} from "lucide-react-native";
import { Property } from "@/src/types";
import { colors } from "@/src/theme/tokens";
import { getPropertyTags } from "@/src/utils/propertyTags";
import PropertyTagsOverlay from "./PropertyTagsOverlay";

interface PropertyCardProps {
  property: Property;
  onPress?: (property: Property) => void;
  onHeartPress?: (property: Property) => void;
  onMovePress?: (property: Property) => void;
  isSaved?: boolean;
  showMoveButton?: boolean;
  moveButtonRef?: React.RefObject<View | null>;
  testID?: string;
}

const PropertyCard = memo(
  ({
    property,
    onPress,
    onHeartPress,
    onMovePress,
    isSaved = false,
    showMoveButton = false,
    moveButtonRef,
    testID,
  }: PropertyCardProps) => {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const screenWidth = Dimensions.get("window").width;
    const cardWidth = screenWidth - 32; // Account for mx-4 margins

    const handleCardPress = () => {
      onPress?.(property);
    };

    const handleHeartPress = () => {
      onHeartPress?.(property);
    };

    const handleMovePress = () => {
      onMovePress?.(property);
    };

    const handleScroll = (event: any) => {
      const slideSize = event.nativeEvent.layoutMeasurement.width;
      const index = event.nativeEvent.contentOffset.x / slideSize;
      const roundIndex = Math.round(index);
      setCurrentImageIndex(roundIndex);
    };

    const formatPrice = (price: number) => {
      return price.toLocaleString("en-AE") + " AED";
    };

    const formatSize = (sizeSqft: number) => {
      return sizeSqft.toLocaleString() + " ft²";
    };

    return (
      <View
        testID={testID}
        className="mb-4 mx-4 bg-slate rounded-xl overflow-hidden border border-gold-alpha"
        style={{
          shadowColor: "#000",
          shadowOpacity: 0.25,
          shadowRadius: 12,
          shadowOffset: { width: 0, height: 8 },
          elevation: 6,
        }}
      >
        {/* Image Container */}
        <View className="relative h-48">
          <ScrollView
            horizontal={true}
            pagingEnabled={true}
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={handleScroll}
            className="w-full h-full"
            scrollEventThrottle={16}
            bounces={false}
            style={{ zIndex: 1 }}
          >
            {property.images.map((imageUrl, index) => (
              <Image
                key={index}
                source={{ uri: imageUrl }}
                style={{ width: cardWidth, height: 192 }}
                contentFit="cover"
                cachePolicy="memory-disk"
              />
            ))}
          </ScrollView>

          {/* Property Tags Overlay */}
          <PropertyTagsOverlay tags={getPropertyTags(property)} />

          {/* Action Buttons Container */}
          <View
            className="absolute top-3 right-3 flex-row gap-2"
            style={{ zIndex: 3 }}
          >
            {/* Move Button */}
            {showMoveButton && (
              <View ref={moveButtonRef}>
                <Pressable
                  testID={testID ? `${testID}-move-button` : undefined}
                  onPress={handleMovePress}
                  accessibilityRole="button"
                  accessibilityLabel="Move to another list"
                  className="bg-black/40 rounded-full items-center justify-center"
                  style={{ minWidth: 36, minHeight: 36 }}
                >
                  <MoreHorizontal color={colors.cream} size={24} />
                </Pressable>
              </View>
            )}

            {/* Heart Button */}
            <Pressable
              testID={testID ? `${testID}-heart-button` : undefined}
              onPress={handleHeartPress}
              accessibilityRole="button"
              accessibilityLabel={
                isSaved ? "Remove from favorites" : "Add to favorites"
              }
              className="bg-black/40 rounded-full items-center justify-center"
              style={{ minWidth: 36, minHeight: 36 }}
            >
              <Heart
                color={isSaved ? colors.gold : colors.cream}
                size={24}
                fill={isSaved ? colors.red : "transparent"}
              />
            </Pressable>
          </View>

          {/* Agent Avatar */}
          <View
            className="absolute bottom-1 left-3 w-12 h-12 bg-white rounded-full items-center justify-center"
            style={{
              zIndex: 3,
              borderWidth: 2,
              borderColor: "white",
              transform: [{ translateY: 8 }],
            }}
          >
            <View className="w-10 h-10 bg-gold rounded-full items-center justify-center">
              <Text className="text-white text-sm font-body font-semibold">
                {property.agent.name.charAt(0)}
              </Text>
            </View>
          </View>

          {/* Photo Count Indicator */}
          {property.images.length > 1 && (
            <View
              className="absolute bottom-3 right-3 bg-black/70 px-2 py-1 rounded-full flex-row items-center"
              style={{ zIndex: 3 }}
            >
              <Camera size={12} color="white" />
              <Text className="text-white text-xs font-body ml-1">
                {currentImageIndex + 1}/{property.images.length}
              </Text>
            </View>
          )}

          {/* Dot Indicators */}
          {property.images.length > 1 && (
            <View
              className="absolute bottom-3 left-0 right-0 flex-row justify-center items-center"
              style={{ zIndex: 2 }}
            >
              {property.images.map((_, index) => (
                <View
                  key={index}
                  className={`w-2 h-2 rounded-full mx-1 ${
                    index === currentImageIndex ? "bg-white" : "bg-white/40"
                  }`}
                />
              ))}
            </View>
          )}
        </View>

        {/* Agent Info Section */}
        <View className="px-4 py-3 flex-row justify-between items-center">
          {/* Left side - Agent info */}
          <View className="flex-1">
            {property.agent.isSuperAgent && (
              <Text className="text-muted text-xs font-body uppercase mb-1">
                SUPERAGENT
              </Text>
            )}
            <Text className="text-cream text-sm font-body">
              {property.agent.name}
            </Text>
          </View>

          {/* Right side - Premium & Listed info */}
          <View className="items-end">
            {property.isPremium && (
              <Text className="text-gold text-xs font-body mb-1">Premium</Text>
            )}
            <Text className="text-muted text-xs font-body">
              Listed {property.listedDaysAgo} day
              {property.listedDaysAgo !== 1 ? "s" : ""} ago
            </Text>
          </View>
        </View>

        {/* Separator Line */}
        <View className="mx-4 h-px bg-gray-300" />

        {/* Content */}
        <Pressable
          testID={testID ? `${testID}-content` : undefined}
          onPress={handleCardPress}
          accessibilityRole="button"
          accessibilityLabel={`Property: ${property.title}, ${formatPrice(
            property.priceAED
          )}, ${property.beds} beds, ${property.baths} baths, ${formatSize(
            property.sizeSqft
          )}`}
        >
          <View className="p-4">
            {/* Property Type */}
            <Text
              className="text-muted text-sm font-body mb-2"
              accessibilityRole="text"
            >
              {property.propertyType}
            </Text>

            {/* Price */}
            <Text
              className="text-gold text-xl font-heading mb-3"
              accessibilityRole="text"
            >
              {formatPrice(property.priceAED)}
            </Text>

            {/* Location */}
            <View className="flex-row items-center mb-4">
              <MapPin color={colors.muted} size={16} />
              <Text
                className="text-muted text-sm font-body ml-2"
                accessibilityRole="text"
              >
                {property.address.streetAddress}, {property.address.area}
              </Text>
            </View>

            {/* Facts Row */}
            <View className="flex-row items-center space-x-6 gap-4">
              {/* Beds */}
              <View className="flex-row items-center">
                <Bed color={colors.muted} size={16} />
                <Text className="text-muted text-sm font-body ml-1">
                  {property.beds}
                </Text>
              </View>

              {/* Baths */}
              <View className="flex-row items-center">
                <Bath color={colors.muted} size={16} />
                <Text className="text-muted text-sm font-body ml-1">
                  {property.baths}
                </Text>
              </View>

              {/* Size */}
              <View className="flex-row items-center">
                <Square color={colors.muted} size={16} />
                <Text className="text-muted text-sm font-body ml-1">
                  {formatSize(property.sizeSqft)}
                </Text>
              </View>
            </View>
          </View>
        </Pressable>
      </View>
    );
  }
);

PropertyCard.displayName = "PropertyCard";

export default PropertyCard;
