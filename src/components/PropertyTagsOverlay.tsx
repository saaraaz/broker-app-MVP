import React from "react";
import { View, Text } from "react-native";
import { Check } from "lucide-react-native";
import { PropertyTag } from "@/src/types";
import { colors } from "@/src/theme/tokens";

interface PropertyTagsOverlayProps {
  tags: PropertyTag[];
}

export default function PropertyTagsOverlay({
  tags,
}: PropertyTagsOverlayProps) {
  if (!tags || tags.length === 0) return null;

  const getTagStyles = (tag: PropertyTag) => {
    if (tag === "VERIFIED") {
      return {
        backgroundColor: colors.palette.success,
        color: colors.semantic.text.primary,
      };
    }

    if (tag === "HOT OFFER") {
      return {
        backgroundColor: colors.semantic.interactive.default,
        color: colors.palette.neutral[800],
      };
    }

    if (tag === "NEW PROJECT" || tag.startsWith("COMPLETION:")) {
      return {
        backgroundColor: colors.palette.neutral[400],
        color: colors.semantic.text.primary,
      };
    }

    // Default for "NEW", "ON SALE", and other tags
    return {
      backgroundColor: colors["tag-beige"],
      color: colors["gray-800"],
    };
  };

  return (
    <View
      className="absolute top-2 left-2 z-10"
      style={{ gap: 6 }} // Space between tags
    >
      {tags.map((tag, index) => {
        const tagStyles = getTagStyles(tag);
        const isVerified = tag === "VERIFIED";

        return (
          <View
            key={`${tag}-${index}`}
            className="flex-row items-center rounded-full px-2 py-1"
            style={{
              backgroundColor: tagStyles.backgroundColor,
              alignSelf: "flex-start", // Make each tag only as wide as its content
            }}
          >
            {isVerified && (
              <Check
                size={14}
                color={colors.semantic.text.primary}
                style={{ marginRight: 4 }}
              />
            )}
            <Text
              className="font-body text-xs font-semibold uppercase"
              style={{ color: tagStyles.color }}
            >
              {tag}
            </Text>
          </View>
        );
      })}
    </View>
  );
}
