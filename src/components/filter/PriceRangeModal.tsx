import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Dimensions,
  Keyboard,
} from "react-native";
import ModalLayout from "@/src/components/ModalLayout";
import MultiSlider from "@ptomasroos/react-native-multi-slider";
import { X } from "lucide-react-native";
import { colors } from "@/src/theme/tokens";

import { useFilterStore } from "@/src/stores/filterStore";
import { usePropertiesForPriceModal } from "@/src/hooks/useFilters";

interface PriceRangeModalProps {
  visible: boolean;
  onClose: () => void;
}

export default function PriceRangeModal({
  visible,
  onClose,
}: PriceRangeModalProps) {
  const { priceRange, setPriceRange } = useFilterStore();
  const propertiesForModal = usePropertiesForPriceModal(); // Gets properties filtered by ALL other filters except price
  const MIN_PRICE = 20000;
  const MAX_PRICE = 10000000; // Increased to 10M to accommodate all properties
  const STEP_SIZE = 1000; // Smaller step for better sensitivity

  // Refs for TextInput management
  const minInputRef = useRef<TextInput>(null);
  const maxInputRef = useRef<TextInput>(null);

  // Focus state management for input borders
  const [isMinInputFocused, setIsMinInputFocused] = useState(false);
  const [isMaxInputFocused, setIsMaxInputFocused] = useState(false);

  // Helper functions
  const formatPriceWithCommas = (price: number) =>
    price.toLocaleString("en-US");

  // Initialize local state from store
  const [sliderValues, setSliderValues] = useState([
    priceRange.min,
    priceRange.max,
  ]);
  const [minInputValue, setMinInputValue] = useState(
    priceRange.min === 0 ? "" : formatPriceWithCommas(priceRange.min)
  );
  const [maxInputValue, setMaxInputValue] = useState(
    priceRange.max === Number.MAX_SAFE_INTEGER
      ? ""
      : formatPriceWithCommas(priceRange.max)
  );

  const [minPrice, maxPrice] = sliderValues;

  // Reset state when modal opens
  useEffect(() => {
    if (visible) {
      // Clamp slider values to visual range, but keep unlimited input values
      const clampedMin = Math.max(
        MIN_PRICE,
        Math.min(MAX_PRICE, priceRange.min)
      );
      const clampedMax = Math.max(
        MIN_PRICE,
        Math.min(MAX_PRICE, priceRange.max)
      );

      setSliderValues([clampedMin, clampedMax]);
      setMinInputValue(
        priceRange.min === 0 ? "" : formatPriceWithCommas(priceRange.min)
      );
      setMaxInputValue(
        priceRange.max === Number.MAX_SAFE_INTEGER
          ? ""
          : formatPriceWithCommas(priceRange.max)
      );
    }
  }, [visible, priceRange]);

  // Reset state and close modal
  const handleClose = () => {
    // Reset to store values when closing with X button
    const clampedMin = Math.max(MIN_PRICE, Math.min(MAX_PRICE, priceRange.min));
    const clampedMax = Math.max(MIN_PRICE, Math.min(MAX_PRICE, priceRange.max));

    setSliderValues([clampedMin, clampedMax]);
    setMinInputValue(
      priceRange.min === 0 ? "" : formatPriceWithCommas(priceRange.min)
    );
    setMaxInputValue(
      priceRange.max === Number.MAX_SAFE_INTEGER
        ? ""
        : formatPriceWithCommas(priceRange.max)
    );
    Keyboard.dismiss();
    onClose();
  };

  const handleSliderChange = (values: number[]) => {
    setSliderValues(values);
    // When slider is at edges, show empty (meaning no limit)
    setMinInputValue(
      values[0] === MIN_PRICE ? "" : formatPriceWithCommas(values[0])
    );
    setMaxInputValue(
      values[1] === MAX_PRICE ? "" : formatPriceWithCommas(values[1])
    );
  };

  const formatAsUserTypes = (text: string) => {
    // Remove all non-digits
    const numbers = text.replace(/[^0-9]/g, "");
    if (numbers === "") return "";

    // Add commas for formatting
    const num = parseInt(numbers, 10);
    return num.toLocaleString("en-US");
  };

  const handleMinInputChange = (text: string) => {
    const formatted = formatAsUserTypes(text);
    setMinInputValue(formatted);
    // DON'T update slider while typing - only on blur
  };

  const handleMaxInputChange = (text: string) => {
    const formatted = formatAsUserTypes(text);
    setMaxInputValue(formatted);
    // DON'T update slider while typing - only on blur
  };

  const isValidNumber = (text: string): boolean => {
    if (text === "") return true; // Empty is valid (means no limit)
    const numValue = parseInt(text.replace(/,/g, ""), 10);
    // Only reject NaN, negatives, and decimals - accept 0 and any positive integer
    return !isNaN(numValue) && numValue >= 0 && text.indexOf(".") === -1;
  };

  const handleMinInputBlur = () => {
    setIsMinInputFocused(false); // Clear focus state

    if (minInputValue === "") {
      // Empty means no minimum limit, clamp slider to visual range
      setSliderValues([MIN_PRICE, maxPrice]);
      return;
    }

    if (!isValidNumber(minInputValue)) {
      // Reset to empty if invalid format (no minimum limit)
      setMinInputValue("");
      setSliderValues([MIN_PRICE, maxPrice]);
      return;
    }

    const numValue = parseInt(minInputValue.replace(/,/g, ""), 10);

    // For slider: clamp to visual range, but keep actual input value
    const clampedSliderMin = Math.max(MIN_PRICE, Math.min(MAX_PRICE, numValue));
    const clampedSliderMax = Math.max(clampedSliderMin, maxPrice);

    setSliderValues([clampedSliderMin, clampedSliderMax]);
    setMinInputValue(formatPriceWithCommas(numValue));
  };

  const handleMaxInputBlur = () => {
    setIsMaxInputFocused(false); // Clear focus state

    if (maxInputValue === "") {
      // Empty means no maximum limit, clamp slider to visual range
      setSliderValues([minPrice, MAX_PRICE]);
      return;
    }

    if (!isValidNumber(maxInputValue)) {
      // Reset to empty if invalid format (no maximum limit)
      setMaxInputValue("");
      setSliderValues([minPrice, MAX_PRICE]);
      return;
    }

    const numValue = parseInt(maxInputValue.replace(/,/g, ""), 10);

    // For slider: clamp to visual range, but keep actual input value
    const clampedSliderMax = Math.max(MIN_PRICE, Math.min(MAX_PRICE, numValue));
    const clampedSliderMin = Math.min(clampedSliderMax, minPrice);

    setSliderValues([clampedSliderMin, clampedSliderMax]);
    setMaxInputValue(formatPriceWithCommas(numValue));
  };

  const handleApply = () => {
    // Use actual input values with NO LIMITS!
    const finalMin =
      minInputValue === ""
        ? 0 // No minimum limit
        : parseInt(minInputValue.replace(/,/g, ""), 10);
    const finalMax =
      maxInputValue === ""
        ? Number.MAX_SAFE_INTEGER // No maximum limit
        : parseInt(maxInputValue.replace(/,/g, ""), 10);

    setPriceRange({ min: finalMin, max: finalMax });
    onClose();
  };

  const handleMinInputFocus = () => {
    // If max input was focused, blur it first
    maxInputRef.current?.blur();
    handleMaxInputBlur();
    // Set focus state for border styling
    setIsMinInputFocused(true);
    setIsMaxInputFocused(false);
  };

  const handleMaxInputFocus = () => {
    // If min input was focused, blur it first
    minInputRef.current?.blur();
    handleMinInputBlur();
    // Set focus state for border styling
    setIsMaxInputFocused(true);
    setIsMinInputFocused(false);
  };

  const handleClear = () => {
    // Clear means no limits - empty inputs, slider at full range
    setSliderValues([MIN_PRICE, MAX_PRICE]);
    setMinInputValue(""); // No minimum limit
    setMaxInputValue(""); // No maximum limit
  };

  const getFilteredPropertiesCount = () => {
    // NO LIMITS on actual filtering - accept ANY positive numbers!
    const currentMinPrice =
      minInputValue === ""
        ? 0 // No minimum limit when empty
        : parseInt(minInputValue.replace(/,/g, ""), 10);
    const currentMaxPrice =
      maxInputValue === ""
        ? Number.MAX_SAFE_INTEGER // No maximum limit when empty
        : parseInt(maxInputValue.replace(/,/g, ""), 10);

    return propertiesForModal.filter(
      (property) =>
        property.priceAED >= currentMinPrice &&
        property.priceAED <= currentMaxPrice
    ).length;
  };

  const hasAnyValue = minInputValue !== "" || maxInputValue !== "";
  const filteredCount = getFilteredPropertiesCount();

  return (
    <ModalLayout
      testID="price-range-modal"
      visible={visible}
      onClose={handleClose}
      maxHeight={0.8} // Need more space for slider and inputs
      header={
        <View className="flex-row justify-between items-center">
          <Text className="text-xl font-semibold" style={{ color: colors.palette.neutral[950] }}>
            Price Range (AED)
          </Text>
          <TouchableOpacity
            onPress={handleClose}
            className="p-2 -mr-2"
            accessibilityLabel="Close price filter"
          >
            <X size={24} color={colors.palette.neutral[500]} />
          </TouchableOpacity>
        </View>
      }
      showResultsButton={{
        title:
          filteredCount === 0
            ? "No properties available"
            : `Show ${filteredCount.toLocaleString()} properties`,
        onPress: handleApply,
        disabled: filteredCount === 0,
        accessibilityLabel:
          filteredCount === 0
            ? "No properties available for current price range"
            : `Apply price filter and show ${filteredCount} properties`,
      }}
      clearButton={
        hasAnyValue
          ? {
              title: "Clear",
              onPress: handleClear,
              accessibilityLabel: "Clear price filter",
            }
          : undefined
      }
    >
      {/* Slider and Input Section */}
      {/* Multi-Slider */}
      <View className="mb-8">
        <MultiSlider
          values={sliderValues}
          sliderLength={Dimensions.get("window").width - 100}
          onValuesChange={handleSliderChange}
          min={MIN_PRICE}
          max={MAX_PRICE}
          step={STEP_SIZE}
          allowOverlap={false}
          snapped={false}
          minMarkerOverlapDistance={30}
          customMarker={() => (
            <View
              className="w-6 h-6 rounded-full shadow-lg"
              style={{
                backgroundColor: colors.semantic.background.inverse,
                borderWidth: 4,
                borderColor: colors.semantic.interactive.default,
              }}
            />
          )}
          trackStyle={{
            height: 4,
            backgroundColor: colors.palette.neutral[200],
            borderRadius: 2,
          }}
          selectedStyle={{
            backgroundColor: colors.semantic.interactive.default,
            height: 4,
            borderRadius: 2,
          }}
          containerStyle={{
            height: 40,
            alignItems: "center",
          }}
          markerStyle={{
            height: 24,
            width: 24,
            backgroundColor: colors.palette.neutral[50],
            borderColor: colors.semantic.interactive.default,
            borderWidth: 4,
            shadowColor: "#000000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.25,
            shadowRadius: 3.84,
            elevation: 5,
          }}
          enabledOne={true}
          enabledTwo={true}
          touchDimensions={{
            height: 40,
            width: 40,
            borderRadius: 20,
            slipDisplacement: 40,
          }}
        />
      </View>

      {/* Price Input Fields */}
      <View className="flex-row justify-between mb-8">
        <View className="flex-1 mr-4">
          <TextInput
            testID="min-price-input"
            ref={minInputRef}
            value={minInputValue}
            onChangeText={handleMinInputChange}
            onFocus={handleMinInputFocus}
            onBlur={handleMinInputBlur}
            onSubmitEditing={() => {
              handleMinInputBlur();
              Keyboard.dismiss();
            }}
            className="rounded-lg px-4 py-3 text-center"
            style={{
              borderWidth: 1,
              borderColor: isMinInputFocused ? colors.semantic.border.focused : colors.palette.neutral[300],
            }}
            keyboardType="numeric"
            returnKeyType="done"
            placeholder="No min."
            placeholderTextColor={colors.palette.neutral[400]}
          />
        </View>

        <View className="justify-center">
          <Text className="text-lg" style={{ color: colors.palette.neutral[500] }}>—</Text>
        </View>

        <View className="flex-1 ml-4">
          <TextInput
            testID="max-price-input"
            ref={maxInputRef}
            value={maxInputValue}
            onChangeText={handleMaxInputChange}
            onFocus={handleMaxInputFocus}
            onBlur={handleMaxInputBlur}
            onSubmitEditing={() => {
              handleMaxInputBlur();
              Keyboard.dismiss();
            }}
            className="rounded-lg px-4 py-3 text-center"
            style={{
              borderWidth: 1,
              borderColor: isMaxInputFocused ? colors.semantic.border.focused : colors.palette.neutral[300],
            }}
            keyboardType="numeric"
            returnKeyType="done"
            placeholder="No max."
            placeholderTextColor={colors.palette.neutral[400]}
          />
        </View>
      </View>
    </ModalLayout>
  );
}
