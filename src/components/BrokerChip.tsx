import React from "react";
import { Pressable, Text } from "react-native";
import { colors } from "@/src/theme/tokens";

export type ChipSize = "sm" | "md" | "lg";

export interface StyleOverrides {
  paddingX?: number;
  paddingY?: number;
  fontSize?: string;
  borderRadius?: number;
  borderWidth?: number;
  backgroundColor?: string;
  borderColor?: string;
  textColor?: string;
}

interface BrokerChipProps {
  title: string;
  size?: ChipSize;
  onPress?: () => void;
  accessibilityLabel?: string;
  icon?: React.ReactNode;
  disabled?: boolean;
  styleOverrides?: StyleOverrides;
  testID?: string;
}

export default function BrokerChip({
  title,
  size = "md",
  onPress,
  accessibilityLabel,
  icon,
  disabled = false,
  styleOverrides,
  testID,
}: BrokerChipProps) {
  // Size configurations for chips
  const sizeConfig = {
    sm: { paddingX: 12, paddingY: 6, fontSize: "text-sm" },
    md: { paddingX: 16, paddingY: 8, fontSize: "text-base" },
    lg: { paddingX: 20, paddingY: 10, fontSize: "text-lg" },
  };

  const defaultSizeConfig = sizeConfig[size];

  // Default chip styling
  const chipDefaults = {
    backgroundColor: colors.semantic.surface.selected,
    borderColor: "transparent",
    textColor: colors.semantic.interactive.default,
    borderRadius: 8,
  };

  // Apply style overrides with defaults
  const finalPaddingX = styleOverrides?.paddingX ?? defaultSizeConfig.paddingX;
  const finalPaddingY = styleOverrides?.paddingY ?? defaultSizeConfig.paddingY;
  const finalFontSize = styleOverrides?.fontSize ?? defaultSizeConfig.fontSize;
  const finalBorderRadius =
    styleOverrides?.borderRadius ?? chipDefaults.borderRadius;
  const finalBorderWidth = styleOverrides?.borderWidth ?? 0;
  const finalBackgroundColor =
    styleOverrides?.backgroundColor ?? chipDefaults.backgroundColor;
  const finalBorderColor =
    styleOverrides?.borderColor ?? chipDefaults.borderColor;
  const finalTextColor = styleOverrides?.textColor ?? chipDefaults.textColor;

  return (
    <Pressable
      testID={testID}
      className="flex-row items-center justify-center"
      style={{
        paddingHorizontal: finalPaddingX,
        paddingVertical: finalPaddingY,
        borderRadius: finalBorderRadius,
        borderWidth: finalBorderWidth,
        borderColor: finalBorderColor,
        backgroundColor: finalBackgroundColor,
        opacity: disabled ? 0.5 : 1,
      }}
      onPress={disabled ? undefined : onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel || title}
      disabled={disabled}
    >
      {title && (
        <Text
          className={`font-body ${finalFontSize} ${icon ? "mr-2" : ""}`}
          style={{ color: finalTextColor }}
        >
          {title}
        </Text>
      )}
      {icon && icon}
    </Pressable>
  );
}

