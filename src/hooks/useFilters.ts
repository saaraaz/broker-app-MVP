import { useMemo } from "react";
import {
  useFilterStore,
  computeFilteredProperties,
  FilterType,
} from "@/src/stores/filterStore";
import { Property } from "@/src/types";

// =============================================
// COMPONENT-LEVEL COMPUTATION HOOKS
// =============================================

/**
 * Main hook for getting filtered properties with ALL filters applied
 * Uses useMemo to cache results and prevent unnecessary recalculations
 */
export const useFilteredProperties = (): Property[] => {
  const filters = useFilterStore();

  return useMemo(() => {
    return computeFilteredProperties(filters, []); // Apply ALL filters
  }, [
    filters.category,
    filters.propertyType,
    filters.location,
    filters.priceRange,
    filters.readinessType,
    filters.viewCommercialOnly,
    filters.bedsAndBaths,
    filters.amenities,
  ]);
};

/**
 * Hook for getting property count with ALL filters applied
 */
export const usePropertyCount = (): number => {
  const filteredProperties = useFilteredProperties();
  return filteredProperties.length;
};

/**
 * Equal Filter Treatment: Get properties excluding specific filters
 * Perfect for modals that need to show available options within other active filters
 */
export const useFilteredPropertiesExcluding = (
  excludeFilters: FilterType[]
): Property[] => {
  const filters = useFilterStore();

  return useMemo(() => {
    return computeFilteredProperties(filters, excludeFilters);
  }, [
    filters.category,
    filters.propertyType,
    filters.location,
    filters.priceRange,
    filters.readinessType,
    filters.viewCommercialOnly,
    filters.bedsAndBaths,
    filters.amenities,
    excludeFilters, // Include dependency on excludeFilters
  ]);
};

// =============================================
// CONVENIENCE HOOKS FOR MODALS
// =============================================

/**
 * For Price Range Modal: Get properties filtered by everything EXCEPT price
 */
export const usePropertiesForPriceModal = (): Property[] => {
  return useFilteredPropertiesExcluding(["price"]);
};

/**
 * For Property Type Modal: Get properties filtered by everything EXCEPT propertyType
 */
export const usePropertiesForPropertyTypeModal = (): Property[] => {
  return useFilteredPropertiesExcluding(["propertyType"]);
};

/**
 * For Category Modal: Get properties filtered by everything EXCEPT category
 */
export const usePropertiesForCategoryModal = (): Property[] => {
  return useFilteredPropertiesExcluding(["category"]);
};

/**
 * For Location Modal: Get properties filtered by everything EXCEPT location
 */
export const usePropertiesForLocationModal = (): Property[] => {
  return useFilteredPropertiesExcluding(["location"]);
};

/**
 * For Beds & Baths Modal: Get properties filtered by everything EXCEPT bedsAndBaths
 */
export const usePropertiesForBedsAndBathsModal = (): Property[] => {
  return useFilteredPropertiesExcluding(["bedsAndBaths"]);
};

/**
 * For Amenities Modal: Get properties filtered by everything EXCEPT amenities
 */
export const usePropertiesForAmenitiesModal = (): Property[] => {
  return useFilteredPropertiesExcluding(["amenities"]);
};

// =============================================
// FILTER STATE HOOKS
// =============================================

/**
 * Hook to check if a specific filter is active (for button states)
 */
export const useIsFilterActive = (
  filterType:
    | "category"
    | "propertyType"
    | "price"
    | "readiness"
    | "bedsAndBaths"
    | "amenities"
): boolean => {
  return useFilterStore((state) => {
    switch (filterType) {
      case "category":
        return state.category !== "Buy"; // Buy is default, so not "active"
      case "propertyType":
        return state.propertyType !== null;
      case "price":
        return (
          state.priceRange.min > 0 ||
          state.priceRange.max < Number.MAX_SAFE_INTEGER
        );
      case "readiness":
        return state.readinessType !== "Any";
      case "bedsAndBaths":
        return (
          state.bedsAndBaths.bedrooms.length > 0 ||
          state.bedsAndBaths.bathrooms.length > 0
        );
      case "amenities":
        return state.amenities.selectedAmenities.length > 0;
      default:
        return false;
    }
  });
};

/**
 * Check if any filters are active (for showing "Clear All" button)
 */
export const useHasActiveFilters = (): boolean => {
  const filters = useFilterStore();

  return useMemo(() => {
    // Check if any filter is in non-default state
    return (
      filters.category !== "Buy" ||
      filters.propertyType !== null ||
      filters.priceRange.min > 0 ||
      filters.priceRange.max < Number.MAX_SAFE_INTEGER ||
      filters.readinessType !== "Any" ||
      filters.location.city !== null ||
      filters.location.searchTerms.length > 0 ||
      filters.viewCommercialOnly ||
      filters.bedsAndBaths.bedrooms.length > 0 ||
      filters.bedsAndBaths.bathrooms.length > 0 ||
      filters.amenities.selectedAmenities.length > 0
    );
  }, [
    filters.category,
    filters.propertyType,
    filters.priceRange,
    filters.readinessType,
    filters.location,
    filters.viewCommercialOnly,
    filters.bedsAndBaths,
    filters.amenities,
  ]);
};

// =============================================
// CLEAR ALL FILTERS FUNCTIONALITY
// =============================================

/**
 * Hook to get active filter names for display (useful for "Clear All" button)
 * Returns array of human-readable filter descriptions
 */
export const useActiveFilterNames = (): string[] => {
  const filters = useFilterStore();

  return useMemo(() => {
    const activeFilters: string[] = [];

    if (filters.category !== "Buy") {
      activeFilters.push(filters.category);
    }

    if (filters.propertyType) {
      activeFilters.push(filters.propertyType);
    }

    if (
      filters.priceRange.min > 0 ||
      filters.priceRange.max < Number.MAX_SAFE_INTEGER
    ) {
      activeFilters.push("Price Range");
    }

    if (filters.readinessType !== "Any") {
      activeFilters.push(filters.readinessType);
    }

    if (filters.location.city) {
      activeFilters.push(filters.location.city);
    }

    if (filters.location.searchTerms.length > 0) {
      if (filters.location.searchTerms.length === 1) {
        activeFilters.push(filters.location.searchTerms[0]);
      } else {
        activeFilters.push(`${filters.location.searchTerms.length} areas`);
      }
    }

    if (filters.viewCommercialOnly) {
      activeFilters.push("Commercial Only");
    }

    if (
      filters.bedsAndBaths.bedrooms.length > 0 ||
      filters.bedsAndBaths.bathrooms.length > 0
    ) {
      activeFilters.push("Beds & Baths");
    }

    if (filters.amenities.selectedAmenities.length > 0) {
      if (filters.amenities.selectedAmenities.length === 1) {
        activeFilters.push(filters.amenities.selectedAmenities[0]);
      } else {
        activeFilters.push(
          `${filters.amenities.selectedAmenities.length} amenities`
        );
      }
    }

    return activeFilters;
  }, [
    filters.category,
    filters.propertyType,
    filters.priceRange,
    filters.readinessType,
    filters.location,
    filters.viewCommercialOnly,
    filters.bedsAndBaths,
    filters.amenities,
  ]);
};

/**
 * Hook to check if there are clearable filters active
 * (excludes location/address and readiness per user requirements)
 */
export const useClearableFiltersExist = (): boolean => {
  const filters = useFilterStore();

  return useMemo(() => {
    // Check filters that can be cleared (excludes location and readiness)
    return (
      (filters.propertyType !== null && filters.propertyType.length > 0) ||
      filters.priceRange.min !== 0 ||
      filters.priceRange.max !== Number.MAX_SAFE_INTEGER ||
      filters.bedsAndBaths.bedrooms.length > 0 ||
      filters.bedsAndBaths.bathrooms.length > 0 ||
      filters.amenities.selectedAmenities.length > 0
    );
  }, [
    filters.propertyType,
    filters.priceRange,
    filters.bedsAndBaths,
    filters.amenities,
  ]);
};

/**
 * Hook to get filter count for red badge
 * Shows nothing for city/area only. Shows "1" for readiness if set.
 * Counts other active filters.
 */
export const useFilterBadgeCount = (): number => {
  const filters = useFilterStore();

  return useMemo(() => {
    let count = 0;

    // Count readiness if set (Buy > Off-plan or Buy > Ready)
    if (filters.readinessType && filters.readinessType !== "Any") {
      count++;
    }

    // Count other filters (excludes location per requirements)
    if (filters.propertyType !== null && filters.propertyType.length > 0)
      count++;
    if (
      filters.priceRange.min !== 0 ||
      filters.priceRange.max !== Number.MAX_SAFE_INTEGER
    )
      count++;
    if (
      filters.bedsAndBaths.bedrooms.length > 0 ||
      filters.bedsAndBaths.bathrooms.length > 0
    )
      count++;
    if (filters.amenities.selectedAmenities.length > 0) count++;

    return count;
  }, [
    filters.propertyType,
    filters.priceRange,
    filters.readinessType,
    filters.bedsAndBaths,
    filters.amenities,
  ]);
};
