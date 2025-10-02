import { PriceRange, Property } from "@/src/types";
import { SortOption } from "@/src/types/sort";

/**
 * Formats a price with K (thousands) or M (millions) suffix
 * Removes unnecessary .0 decimals for cleaner display
 *
 * @param price - The price number to format
 * @returns Formatted price string (e.g., "1.5M", "989K", "9M")
 *
 * Examples:
 * - 1,500,000 → "1.5M"
 * - 9,004,000 → "9M" (not "9.0M")
 * - 989,000 → "989K"
 * - 102,750 → "102.8K"
 */
export const formatPriceLabel = (price: number): string => {
  if (price >= 1000000) {
    // Millions: 1M, 1.5M, 9M (not 9.0M)
    const millions = price / 1000000;
    let formatted = millions.toFixed(1);
    // Remove .0 if it exists (9.0 → 9)
    if (formatted.endsWith(".0")) {
      formatted = formatted.slice(0, -2);
    }
    return `${formatted}M`;
  } else if (price >= 1000) {
    // Thousands: 989K, 102.8K, 1K (not 1.0K)
    const thousands = price / 1000;
    let formatted = thousands.toFixed(1);
    // Remove .0 if it exists (1.0 → 1)
    if (formatted.endsWith(".0")) {
      formatted = formatted.slice(0, -2);
    }
    return `${formatted}K`;
  }
  return price.toLocaleString();
};

/**
 * Formats a price range for display on filter buttons
 *
 * @param priceRange - The price range object with min/max values
 * @returns Formatted range string for button display
 *
 * Examples:
 * - Both set: "4.4M to 14.7M AED"
 * - Max only: "Up to 14.7M AED"
 * - Min only: "From 4.4M AED"
 * - Default: "Price"
 */
export const getPriceRangeLabel = (priceRange: PriceRange): string => {
  const hasMinSet = priceRange.min > 0;
  const hasMaxSet = priceRange.max < Number.MAX_SAFE_INTEGER;

  if (hasMinSet && hasMaxSet) {
    // Both min and max set: "4.4M to 14.7M AED"
    return `${formatPriceLabel(priceRange.min)} to ${formatPriceLabel(
      priceRange.max
    )} AED`;
  } else if (hasMaxSet) {
    // Only max set: "Up to 14.7M AED"
    return `Up to ${formatPriceLabel(priceRange.max)} AED`;
  } else if (hasMinSet) {
    // Only min set: "From 4.4M AED"
    return `From ${formatPriceLabel(priceRange.min)} AED`;
  }

  return "Price";
};

/**
 * Gets display text for the search bar based on selected location filters
 *
 * @param selectedCity - Currently selected city
 * @param selectedSearchTerms - Array of selected area search terms
 * @returns Formatted display text for the search bar
 *
 * Examples:
 * - No terms: "Dubai" (city name)
 * - One term: "Downtown Dubai"
 * - Multiple terms: "Downtown Dubai & 2 more"
 */
export const getSearchBarDisplayText = (
  selectedCity: string | null,
  selectedSearchTerms: string[]
): string => {
  if (selectedSearchTerms.length === 0) {
    return selectedCity || "";
  } else if (selectedSearchTerms.length === 1) {
    return selectedSearchTerms[0];
  } else {
    const additionalCount = selectedSearchTerms.length - 1;
    return `${selectedSearchTerms[0]} & ${additionalCount} more`;
  }
};

/**
 * Formats an array of bedroom/bathroom selections into a smart range or comma-separated list
 *
 * @param selections - Array of selected bedroom/bathroom options
 * @param type - "beds" or "baths" for proper labeling
 * @returns Formatted string (e.g., "3-5 beds", "2,5 baths", "Studio, 3,4,5 beds")
 */
export const formatBedsOrBaths = (
  selections: string[],
  type: "beds" | "baths"
): string => {
  if (selections.length === 0) return "";

  // Separate Studio from numeric values
  const hasStudio = selections.includes("Studio");
  const numericSelections = selections
    .filter((s) => s !== "Studio")
    .map((s) => (s === "7+" ? 7 : parseInt(s, 10)))
    .filter((n) => !isNaN(n))
    .sort((a, b) => a - b);

  const formatNumericRange = (nums: number[]): string => {
    if (nums.length === 0) return "";

    // Check if it's a consecutive range
    let isConsecutive = true;
    for (let i = 1; i < nums.length; i++) {
      if (nums[i] !== nums[i - 1] + 1) {
        isConsecutive = false;
        break;
      }
    }

    if (isConsecutive && nums.length > 1) {
      // Format as range: "3-5"
      const last =
        selections.includes("7+") && nums[nums.length - 1] === 7
          ? "7+"
          : nums[nums.length - 1].toString();
      return `${nums[0]}-${last}`;
    } else {
      // Format as comma-separated: "2,5"
      return nums
        .map((n) => {
          if (n === 7 && selections.includes("7+")) return "7+";
          return n.toString();
        })
        .join(",");
    }
  };

  const parts: string[] = [];

  if (hasStudio) {
    parts.push("Studio");
  }

  if (numericSelections.length > 0) {
    const formatted = formatNumericRange(numericSelections);
    parts.push(`${formatted} ${type}`);
  }

  return parts.join(", ");
};

/**
 * Creates the beds and baths filter button label
 *
 * @param bedrooms - Array of selected bedroom options
 * @param bathrooms - Array of selected bathroom options
 * @returns Formatted label (e.g., "Studio, 3,4,5 beds; 2-5 baths")
 *
 * Examples:
 * - Both selected: "3-5 beds; 2,5 baths"
 * - Studio + beds + baths: "Studio, 3,4,5 beds; 2-5 baths"
 * - Only beds: "3-5 beds"
 * - Only baths: "2,5 baths"
 * - None: "Beds & Baths"
 */
export const getBedsAndBathsLabel = (
  bedrooms: string[],
  bathrooms: string[]
): string => {
  if (bedrooms.length === 0 && bathrooms.length === 0) {
    return "Beds & Baths";
  }

  const bedsLabel = formatBedsOrBaths(bedrooms, "beds");
  const bathsLabel = formatBedsOrBaths(bathrooms, "baths");

  const parts = [bedsLabel, bathsLabel].filter(Boolean);
  return parts.join("; ");
};

/**
 * Gets the amenities button label based on selection count
 *
 * @param selectedAmenities - Array of selected amenities
 * @returns Formatted label for amenities button
 *
 * Examples:
 * - No selection: "Amenities"
 * - One selection: "Balcony" (shows the amenity name)
 * - Multiple selections: "2 amenities", "10 amenities"
 */
export const getAmenitiesLabel = (selectedAmenities: string[]): string => {
  if (selectedAmenities.length === 0) {
    return "Amenities";
  } else if (selectedAmenities.length === 1) {
    return selectedAmenities[0];
  } else {
    return `${selectedAmenities.length} amenities`;
  }
};

/**
 * Gets dynamic button title based on current filter state
 * Shows active filter values directly on buttons for better UX
 *
 * @param buttonType - The type of filter button
 * @param propertyType - Currently selected property type (for Property Type button)
 * @param priceRange - Current price range (for Price button)
 * @param bedsAndBaths - Current beds and baths selection (for Beds & Baths button)
 * @param amenities - Current amenities selection (for Amenities button)
 * @returns Dynamic button title or default button type
 *
 * Examples:
 * - Property Type with Villa selected: "Villa"
 * - Price with range set: "4.4M to 14.7M AED"
 * - Beds & Baths with selections: "3-5 beds; 2,5 baths"
 * - Amenities with selections: "Balcony" or "3 amenities"
 * - Other buttons: return their default name
 */
export const getFilterButtonTitle = (
  buttonType: string,
  propertyType: string | null = null,
  priceRange?: PriceRange,
  bedsAndBaths?: { bedrooms: string[]; bathrooms: string[] },
  amenities?: { selectedAmenities: string[] }
): string => {
  switch (buttonType) {
    case "Property Type":
      return propertyType || "Property Type";
    case "Price":
      return priceRange ? getPriceRangeLabel(priceRange) : "Price";
    case "Beds & Baths":
      return bedsAndBaths
        ? getBedsAndBathsLabel(bedsAndBaths.bedrooms, bedsAndBaths.bathrooms)
        : "Beds & Baths";
    case "Amenities":
      return amenities
        ? getAmenitiesLabel(amenities.selectedAmenities)
        : "Amenities";
    default:
      return buttonType;
  }
};

/**
 * Sorts an array of properties based on the selected sort option
 *
 * @param properties - Array of properties to sort
 * @param sortBy - The sorting option to apply
 * @returns Sorted array of properties
 *
 * Sorting Logic:
 * - Featured: Featured properties first, then by newest
 * - Newest: Sort by listedDaysAgo (ascending - lower days = newer)
 * - Price (low): Sort by priceAED (ascending - lower first)
 * - Price (high): Sort by priceAED (descending - higher first)
 * - Verified first: isVerified properties first, then by newest
 */
export function sortProperties(
  properties: Property[],
  sortBy: SortOption
): Property[] {
  const sortedProperties = [...properties];

  switch (sortBy) {
    case "Featured":
      return sortedProperties.sort((a, b) => {
        // Featured properties first, then by newest
        if (a.isFeatured && !b.isFeatured) return -1;
        if (!a.isFeatured && b.isFeatured) return 1;
        // Both featured or both not featured, sort by newest
        return a.listedDaysAgo - b.listedDaysAgo;
      });

    case "Newest":
      return sortedProperties.sort((a, b) => a.listedDaysAgo - b.listedDaysAgo);

    case "Price (low)":
      return sortedProperties.sort((a, b) => a.priceAED - b.priceAED);

    case "Price (high)":
      return sortedProperties.sort((a, b) => b.priceAED - a.priceAED);

    case "Verified first":
      return sortedProperties.sort((a, b) => {
        const aIsVerified = a.isVerified ?? false;
        const bIsVerified = b.isVerified ?? false;

        // Verified properties first, then by newest
        if (aIsVerified && !bIsVerified) return -1;
        if (!aIsVerified && bIsVerified) return 1;
        // Both verified or both not verified, sort by newest
        return a.listedDaysAgo - b.listedDaysAgo;
      });

    default:
      return sortedProperties;
  }
}
