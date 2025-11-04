import React from "react";
import { Pressable, Text, View } from "react-native";
import { colors } from "@/src/theme/tokens";

export type ButtonVariant =
  | "selection-dark" // Selection buttons on dark screens (filters on main screen)
  | "selection-light" // Selection buttons on light screens (cities, areas in modal)
  | "selection-secondary" // Secondary selection buttons(buy type filters)
  | "action-primary" // Primary action buttons (Apply, Save)
  | "action-secondary"; // Secondary action buttons (Clear, Cancel)
export type ButtonSize = "sm" | "md" | "lg";

export interface StyleOverrides {
  paddingX?: number;
  paddingY?: number;
  fontSize?: string;
  borderRadius?: number;
  borderWidth?: number;
  backgroundColor?: string;
  borderColor?: string;
  textColor?: string;
  shadowColor?: string;
  shadowOffset?: { width: number; height: number };
  shadowOpacity?: number;
  shadowRadius?: number;
  elevation?: number;
}

interface BrokerButtonProps {
  title?: string;
  variant: ButtonVariant;
  size?: ButtonSize;
  selected?: boolean;
  onPress?: () => void;
  accessibilityLabel?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  disabled?: boolean;
  styleOverrides?: StyleOverrides;
  testID?: string;
}

export default function BrokerButton({
  title,
  variant,
  size = "md",
  selected = false,
  onPress,
  accessibilityLabel,
  leftIcon,
  rightIcon,
  disabled = false,
  styleOverrides,
  testID,
}: BrokerButtonProps) {
  // Size configurations
  const sizeConfig = {
    sm: { paddingX: 12, paddingY: 4, fontSize: "text-sm" },
    md: { paddingX: 16, paddingY: 8, fontSize: "text-base" },
    lg: { paddingX: 20, paddingY: 12, fontSize: "text-lg" },
  };

  // Variant configurations
  const getVariantStyles = () => {
    switch (variant) {
      case "selection-dark":
        // Selection buttons on dark screens (main screen filters)
        return {
          borderColor: selected ? colors.semantic.interactive.default : colors.semantic.text.secondary,
          backgroundColor: "transparent",
          textColor: selected ? colors.semantic.interactive.default : colors.semantic.text.secondary,
          borderRadius: 8,
        };

      case "selection-light":
        // Selection buttons on light screens (cities, areas in modals)
        return {
          borderColor: colors.semantic.interactive.default,
          backgroundColor: selected ? colors.semantic.text.secondary : "transparent",
          textColor: selected ? colors.palette.neutral[50] : colors.semantic.interactive.default,
          borderRadius: 8,
        };

      case "selection-secondary":
        // Secondary selection buttons - borderless when not selected, gold border when selected
        return {
          borderColor: selected ? colors.semantic.interactive.default : "transparent",
          backgroundColor: colors.semantic.surface.selected,
          textColor: colors.semantic.interactive.default,
          borderRadius: 12,
        };

      case "action-primary":
        // Primary actions (Apply, Save, Show X properties)
        return {
          borderColor: colors.semantic.interactive.default,
          backgroundColor: colors.semantic.interactive.default,
          textColor: colors.palette.neutral[50],
          borderRadius: 8,
        };

      case "action-secondary":
        // Secondary actions (Clear, Cancel)
        return {
          borderColor: "transparent",
          backgroundColor: "transparent",
          textColor: colors.semantic.interactive.default,
          borderRadius: 8,
        };

      default:
        return {
          borderColor: colors.semantic.text.secondary,
          backgroundColor: "transparent",
          textColor: colors.semantic.text.secondary,
          borderRadius: 8,
        };
    }
  };

  const variantStyles = getVariantStyles();
  const defaultSizeConfig = sizeConfig[size];

  // Apply style overrides with defaults
  const finalPaddingX = styleOverrides?.paddingX ?? defaultSizeConfig.paddingX;
  const finalPaddingY = styleOverrides?.paddingY ?? defaultSizeConfig.paddingY;
  const finalFontSize = styleOverrides?.fontSize ?? defaultSizeConfig.fontSize;
  const finalBorderRadius =
    styleOverrides?.borderRadius ?? variantStyles.borderRadius;
  const finalBorderWidth =
    styleOverrides?.borderWidth ?? (variant === "action-secondary" ? 0 : 1);
  const finalBackgroundColor =
    styleOverrides?.backgroundColor ?? variantStyles.backgroundColor;
  const finalBorderColor =
    styleOverrides?.borderColor ?? variantStyles.borderColor;
  const finalTextColor = styleOverrides?.textColor ?? variantStyles.textColor;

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
        ...(styleOverrides?.shadowColor && {
          shadowColor: styleOverrides.shadowColor,
          shadowOffset: styleOverrides.shadowOffset ?? { width: 0, height: 2 },
          shadowOpacity: styleOverrides.shadowOpacity ?? 0.25,
          shadowRadius: styleOverrides.shadowRadius ?? 4,
          elevation: styleOverrides.elevation ?? 5,
        }),
      }}
      onPress={disabled ? undefined : onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel || title}
      disabled={disabled}
    >
      {leftIcon && <View className={title ? "mr-2" : ""}>{leftIcon}</View>}
      {title && (
        <Text
          className={`font-body ${finalFontSize}`}
          style={{ color: finalTextColor }}
        >
          {title}
        </Text>
      )}
      {rightIcon && <View className={title ? "ml-2" : ""}>{rightIcon}</View>}
    </Pressable>
  );
}

