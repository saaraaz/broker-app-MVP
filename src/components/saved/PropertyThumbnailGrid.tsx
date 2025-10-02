import React from "react";
import { View, Image } from "react-native";
import { Property } from "@/src/types";

interface PropertyThumbnailGridProps {
  thumbnails: Property[];
  maxThumbnails?: number;
}

export default function PropertyThumbnailGrid({
  thumbnails,
}: PropertyThumbnailGridProps) {
  return (
    <View className="flex-1 p-1 bg-gray-100">
      {/* Top Row */}
      <View className="flex-1 flex-row mb-1">
        <View className="flex-1 mr-1">
          {thumbnails[0] ? (
            <Image
              source={{ uri: thumbnails[0].images[0] }}
              className="flex-1 rounded-sm"
              resizeMode="cover"
            />
          ) : (
            <View className="flex-1 bg-gray-200 rounded-sm" />
          )}
        </View>
        <View className="flex-1">
          {thumbnails[1] ? (
            <Image
              source={{ uri: thumbnails[1].images[0] }}
              className="flex-1 rounded-sm"
              resizeMode="cover"
            />
          ) : (
            <View className="flex-1 bg-gray-200 rounded-sm" />
          )}
        </View>
      </View>
      {/* Bottom Row */}
      <View className="flex-1 flex-row">
        <View className="flex-1 mr-1">
          {thumbnails[2] ? (
            <Image
              source={{ uri: thumbnails[2].images[0] }}
              className="flex-1 rounded-sm"
              resizeMode="cover"
            />
          ) : (
            <View className="flex-1 bg-gray-200 rounded-sm" />
          )}
        </View>
        <View className="flex-1">
          {thumbnails[3] ? (
            <Image
              source={{ uri: thumbnails[3].images[0] }}
              className="flex-1 rounded-sm"
              resizeMode="cover"
            />
          ) : (
            <View className="flex-1 bg-gray-200 rounded-sm" />
          )}
        </View>
      </View>
    </View>
  );
}
