import React, { RefObject, useState, useEffect } from "react";
import {
  View,
  Modal,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
  ScrollView,
  Text,
} from "react-native";
import { X } from "lucide-react-native";
import BrokerButton from "@/src/components/BrokerButton";
import { colors } from "@/src/theme/tokens";

type ModalPositioning = "bottom-sheet" | "dropdown";

interface ModalLayoutProps {
  visible: boolean;
  onClose: () => void;
  children: React.ReactNode;
  header?: React.ReactNode;
  title?: string; // Optional title - creates header automatically
  maxHeight?: number; // As percentage (0-1), optional override

  // Anchor positioning for dropdown modals
  anchorRef?: RefObject<View | null>;
  positioning?: ModalPositioning;
  showHeader?: boolean; // Option to hide header even when title is provided
  showFooter?: boolean; // Option to hide footer

  // Standard footer buttons
  showResultsButton?: {
    title: string;
    onPress: () => void;
    accessibilityLabel?: string;
    disabled?: boolean;
  };
  clearButton?: {
    title: string;
    onPress: () => void;
    accessibilityLabel?: string;
  };
  testID?: string;
}

const SCREEN_HEIGHT = Dimensions.get("window").height;
const SCREEN_WIDTH = Dimensions.get("window").width;

export default function ModalLayout({
  visible,
  onClose,
  children,
  header,
  title,
  maxHeight = 0.8,
  anchorRef,
  positioning = "bottom-sheet",
  showHeader = true,
  showFooter = true,
  showResultsButton,
  clearButton,
  testID,
}: ModalLayoutProps) {
  const isDropdown = positioning === "dropdown";
  const [anchorPosition, setAnchorPosition] = useState<{
    x: number;
    y: number;
    width: number;
    height: number;
  } | null>(null);

  // Measure anchor position when modal becomes visible and anchorRef is provided
  useEffect(() => {
    if (visible && isDropdown && anchorRef?.current) {
      anchorRef.current.measure((x, y, width, height, pageX, pageY) => {
        setAnchorPosition({
          x: pageX,
          y: pageY,
          width,
          height,
        });
      });
    } else if (!visible) {
      setAnchorPosition(null);
    }
  }, [visible, isDropdown, anchorRef]);

  // Calculate dropdown position
  const getDropdownStyle = () => {
    if (!anchorPosition) {
      // Fallback to centered positioning
      return {
        justifyContent: "center" as const,
        alignItems: "center" as const,
        paddingHorizontal: 20,
      };
    }

    // Position dropdown below the anchor button
    const dropdownTop = anchorPosition.y + anchorPosition.height + 8; // 8px gap
    const dropdownLeft = Math.max(
      20,
      Math.min(
        anchorPosition.x,
        SCREEN_WIDTH - 320 // Ensure dropdown doesn't go off-screen (300 + padding)
      )
    );

    return {
      paddingTop: dropdownTop,
      paddingLeft: dropdownLeft,
      paddingRight: 20,
      paddingBottom: 20,
    };
  };

  return (
    <Modal
      testID={testID}
      visible={visible}
      animationType={isDropdown ? "fade" : "slide"}
      transparent
      presentationStyle="overFullScreen"
      statusBarTranslucent
      hardwareAccelerated
    >
      <KeyboardAvoidingView
        className="flex-1 bg-black/50"
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={0}
      >
        {isDropdown ? (
          // Dropdown Modal - Anchor Positioned or Centered
          <View className="flex-1" style={getDropdownStyle()}>
            <Pressable
              className="absolute inset-0"
              onPress={onClose}
              accessible={false}
            />
            <View
              className="rounded-2xl"
              style={{
                backgroundColor: colors.semantic.background.inverse,
                maxHeight: SCREEN_HEIGHT * 0.6,
                width: anchorPosition ? 300 : "100%", // Fixed width when anchored, full width when centered
                maxWidth: 300,
                alignSelf: anchorPosition ? "flex-start" : "center",
              }}
            >
              {/* Header - Dropdown Style */}
              {showHeader && (header || title) && (
                <View className="px-6 py-4 rounded-t-2xl" style={{ backgroundColor: colors.semantic.background.inverse }}>
                  {header ||
                    (title && (
                      <View className="flex-row justify-between items-center">
                        <Text className="text-xl font-display" style={{ color: colors.palette.neutral[950] }}>
                          {title}
                        </Text>
                        <Pressable
                          testID={
                            testID
                              ? `${testID}-close-button`
                              : "modal-close-button"
                          }
                          onPress={onClose}
                          className="w-8 h-8 items-center justify-center"
                          accessibilityRole="button"
                          accessibilityLabel="Close modal"
                        >
                          <X size={24} color={colors.semantic.text.secondary} />
                        </Pressable>
                      </View>
                    ))}
                </View>
              )}

              {/* Content Area */}
              <View
                className={`${
                  !showHeader && !showFooter
                    ? "rounded-2xl"
                    : !showHeader && showFooter
                    ? "rounded-t-2xl"
                    : showHeader && !showFooter
                    ? "rounded-b-2xl"
                    : ""
                }`}
                style={{ backgroundColor: colors.semantic.background.inverse }}
              >
                <ScrollView
                  contentContainerStyle={{
                    paddingHorizontal: 0,
                    paddingTop: 0,
                    paddingBottom: 0,
                  }}
                  showsVerticalScrollIndicator={false}
                  keyboardShouldPersistTaps="handled"
                >
                  {children}
                </ScrollView>
              </View>

              {/* Footer - Only show if showFooter is true */}
              {showFooter && showResultsButton && (
                <View className="px-6 py-6 rounded-b-2xl" style={{ backgroundColor: colors.semantic.background.inverse }}>
                  <View className="flex-row justify-between items-center">
                    {clearButton ? (
                      <BrokerButton
                        testID={
                          testID
                            ? `${testID}-clear-button`
                            : "modal-clear-button"
                        }
                        title={clearButton.title}
                        variant="action-secondary"
                        size="lg"
                        onPress={clearButton.onPress}
                        accessibilityLabel={
                          clearButton.accessibilityLabel || clearButton.title
                        }
                      />
                    ) : (
                      <View />
                    )}

                    <BrokerButton
                      testID={
                        testID ? `${testID}-apply-button` : "modal-apply-button"
                      }
                      title={showResultsButton.title}
                      variant="action-primary"
                      size="lg"
                      onPress={
                        showResultsButton.disabled
                          ? () => {}
                          : showResultsButton.onPress
                      }
                      disabled={showResultsButton.disabled}
                      accessibilityLabel={
                        showResultsButton.accessibilityLabel ||
                        showResultsButton.title
                      }
                    />
                  </View>
                </View>
              )}
            </View>
          </View>
        ) : (
          // Bottom Sheet Modal - Original Layout
          <>
            <Pressable
              className="flex-1"
              onPress={onClose}
              accessible={false}
            />
            <View
              className="rounded-t-3xl"
              style={{
                backgroundColor: colors.semantic.background.inverse,
                maxHeight: SCREEN_HEIGHT * maxHeight,
                display: "flex",
                flexDirection: "column",
              }}
            >
              {/* Header - Bottom Sheet Style */}
              {showHeader && (header || title) && (
                <View className="px-6 py-4 rounded-t-3xl" style={{ backgroundColor: colors.semantic.background.inverse }}>
                  {header ||
                    (title && (
                      <View className="flex-row justify-between items-center">
                        <Text className="text-xl font-display" style={{ color: colors.palette.neutral[950] }}>
                          {title}
                        </Text>
                        <Pressable
                          testID={
                            testID
                              ? `${testID}-close-button`
                              : "modal-close-button"
                          }
                          onPress={onClose}
                          className="w-8 h-8 items-center justify-center"
                          accessibilityRole="button"
                          accessibilityLabel="Close modal"
                        >
                          <X size={24} color={colors.semantic.text.secondary} />
                        </Pressable>
                      </View>
                    ))}
                </View>
              )}

              {/* Content Area */}
              <View
                className={`${
                  // Apply rounded corners based on which sections are visible
                  !showHeader && !showFooter
                    ? "rounded-3xl"
                    : !showHeader && showFooter
                    ? "rounded-t-3xl"
                    : showHeader && !showFooter
                    ? "rounded-b-3xl"
                    : "" // No rounding if both header and footer are present
                }`}
                style={{ backgroundColor: colors.palette.neutral[50] }}
              >
                <ScrollView
                  contentContainerStyle={{
                    paddingHorizontal: 24,
                    paddingTop: 20,
                    paddingBottom: 16,
                  }}
                  showsVerticalScrollIndicator={false}
                  keyboardShouldPersistTaps="handled"
                  style={{
                    maxHeight:
                      showFooter && showResultsButton
                        ? SCREEN_HEIGHT * maxHeight - 180
                        : SCREEN_HEIGHT * maxHeight - 80,
                  }}
                >
                  {children}
                </ScrollView>
              </View>

              {/* Footer - Only show if showFooter is true */}
              {showFooter && showResultsButton && (
                <View className="px-6 py-6 mb-4" style={{ backgroundColor: colors.semantic.background.inverse }}>
                  <View className="flex-row justify-between items-center">
                    {clearButton ? (
                      <BrokerButton
                        testID={
                          testID
                            ? `${testID}-clear-button`
                            : "modal-clear-button"
                        }
                        title={clearButton.title}
                        variant="action-secondary"
                        size="lg"
                        onPress={clearButton.onPress}
                        accessibilityLabel={
                          clearButton.accessibilityLabel || clearButton.title
                        }
                      />
                    ) : (
                      <View />
                    )}

                    <BrokerButton
                      testID={
                        testID ? `${testID}-apply-button` : "modal-apply-button"
                      }
                      title={showResultsButton.title}
                      variant="action-primary"
                      size="lg"
                      onPress={
                        showResultsButton.disabled
                          ? () => {}
                          : showResultsButton.onPress
                      }
                      disabled={showResultsButton.disabled}
                      accessibilityLabel={
                        showResultsButton.accessibilityLabel ||
                        showResultsButton.title
                      }
                    />
                  </View>
                </View>
              )}
            </View>
          </>
        )}
      </KeyboardAvoidingView>
    </Modal>
  );
}
