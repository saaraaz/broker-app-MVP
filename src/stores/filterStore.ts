import { create } from "zustand";
import { devtools } from "zustand/middleware";
import {
  Property,
  PropertyType,
  ReadinessType,
  PriceRange,
  PopularAmenity,
  InPropertyAmenity,
  BuildingCommunityAmenity,
  OutdoorGardenAmenity,
} from "@/src/types";
import { SortOption } from "@/src/types/sort";
import { mockProperties } from "@/src/data/mockProperties";

// =============================================
// TYPES
// =============================================

export interface LocationFilters {
  city: string | null;
  searchTerms: string[];
  termTypes: string[];
}

export interface BedsAndBathsFilters {
  bedrooms: string[]; // ["Studio", "1", "2", "3", "4", "5", "6", "7", "7+"]
  bathrooms: string[]; // ["1", "2", "3", "4", "5", "6", "7", "7+"]
}

export type AmenityType =
  | PopularAmenity
  | InPropertyAmenity
  | BuildingCommunityAmenity
  | OutdoorGardenAmenity;

export interface AmenitiesFilters {
  selectedAmenities: AmenityType[];
}

export interface FilterState {
  // === RAW FILTER VALUES (Simple state only!) ===
  category: "Buy" | "New projects" | "Rent";
  propertyType: PropertyType | null;
  location: LocationFilters;
  priceRange: PriceRange;
  readinessType: "Any" | ReadinessType;
  viewCommercialOnly: boolean;
  bedsAndBaths: BedsAndBathsFilters;
  amenities: AmenitiesFilters;
  sortBy: SortOption;
}

export interface FilterActions {
  // Simple actions that just update state
  setCategory: (category: FilterState["category"]) => void;
  setPropertyType: (propertyType: PropertyType | null) => void;
  setLocation: (location: Partial<LocationFilters>) => void;
  setPriceRange: (priceRange: PriceRange) => void;
  setReadinessType: (readinessType: FilterState["readinessType"]) => void;
  setViewCommercialOnly: (viewCommercialOnly: boolean) => void;
  setBedsAndBaths: (bedsAndBaths: BedsAndBathsFilters) => void;
  setAmenities: (amenities: AmenitiesFilters) => void;

  // Utility actions
  clearAllFilters: () => void;
  clearClearableFilters: () => void; // Clears all except location and readiness
  clearPriceFilter: () => void;
  clearPropertyTypeFilter: () => void;
  clearBedsAndBathsFilter: () => void;
  clearAmenitiesFilter: () => void;
  setSortBy: (sortBy: SortOption) => void;
  resetFiltersForCategory: (category: FilterState["category"]) => void;
}

// =============================================
// PURE HELPER FUNCTIONS (Outside store!)
// =============================================

export type FilterType =
  | "category"
  | "propertyType"
  | "location"
  | "price"
  | "readiness"
  | "bedsAndBaths"
  | "amenities";

/**
 * Pure function to filter properties based on current state
 * Can exclude specific filters for modals (Equal Filter Treatment)
 */
export const computeFilteredProperties = (
  filters: FilterState,
  excludeFilters: FilterType[] = []
): Property[] => {
  let filtered = mockProperties;

  // 1. Category Filter
  if (!excludeFilters.includes("category")) {
    if (filters.category === "New projects") {
      filtered = filtered.filter(
        (property) => property.propertyStatus === "New projects"
      );
    }
    // Note: 'Buy' and 'Rent' show all properties (no additional filtering needed)
  }

  // 2. Property Type Filter
  if (!excludeFilters.includes("propertyType")) {
    if (filters.propertyType) {
      filtered = filtered.filter(
        (property) => property.propertyType === filters.propertyType
      );
    }
  }

  // 3. Location Filter
  if (!excludeFilters.includes("location")) {
    if (filters.location.city || filters.location.searchTerms.length > 0) {
      filtered = filtered.filter((property) => {
        const cityMatch =
          !filters.location.city ||
          property.address.city === filters.location.city;
        const termMatch =
          filters.location.searchTerms.length === 0 ||
          filters.location.searchTerms.some(
            (term) =>
              property.address.area
                .toLowerCase()
                .includes(term.toLowerCase()) ||
              property.title.toLowerCase().includes(term.toLowerCase())
          );
        return cityMatch && termMatch;
      });
    }
  }

  // 4. Price Filter
  if (!excludeFilters.includes("price")) {
    const hasRealPriceRange =
      filters.priceRange.min > 0 ||
      filters.priceRange.max < Number.MAX_SAFE_INTEGER;
    if (hasRealPriceRange) {
      filtered = filtered.filter(
        (property) =>
          property.priceAED >= filters.priceRange.min &&
          property.priceAED <= filters.priceRange.max
      );
    }
  }

  // 5. Readiness Filter (only applies to 'Buy' category)
  if (!excludeFilters.includes("readiness")) {
    if (filters.category === "Buy" && filters.readinessType !== "Any") {
      filtered = filtered.filter((property) =>
        property.readinessStatus?.includes(
          filters.readinessType as ReadinessType
        )
      );
    }
  }

  // 6. Beds & Baths Filter
  if (!excludeFilters.includes("bedsAndBaths")) {
    if (
      filters.bedsAndBaths.bedrooms.length > 0 ||
      filters.bedsAndBaths.bathrooms.length > 0
    ) {
      filtered = filtered.filter((property) => {
        let bedroomMatch = true;
        let bathroomMatch = true;

        // Check bedroom criteria
        if (filters.bedsAndBaths.bedrooms.length > 0) {
          bedroomMatch = filters.bedsAndBaths.bedrooms.some((bedroom) => {
            if (bedroom === "Studio") {
              return property.beds === 0; // Studio = 0 bedrooms
            } else if (bedroom === "7+") {
              return property.beds >= 7;
            } else {
              return property.beds === parseInt(bedroom, 10);
            }
          });
        }

        // Check bathroom criteria
        if (filters.bedsAndBaths.bathrooms.length > 0) {
          bathroomMatch = filters.bedsAndBaths.bathrooms.some((bathroom) => {
            if (bathroom === "7+") {
              return property.baths >= 7;
            } else {
              return property.baths === parseInt(bathroom, 10);
            }
          });
        }

        return bedroomMatch && bathroomMatch;
      });
    }
  }

  // 7. Amenities Filter
  if (!excludeFilters.includes("amenities")) {
    if (filters.amenities.selectedAmenities.length > 0) {
      filtered = filtered.filter((property) => {
        if (!property.amenities) return false;

        // Check if ALL selected amenities are available in the property
        return filters.amenities.selectedAmenities.every((selectedAmenity) => {
          return (
            property.amenities!.popular.includes(selectedAmenity as any) ||
            property.amenities!.inProperty.includes(selectedAmenity as any) ||
            property.amenities!.buildingCommunity.includes(
              selectedAmenity as any
            ) ||
            property.amenities!.outdoorGarden.includes(selectedAmenity as any)
          );
        });
      });
    }
  }

  // Note: Commercial filter can be added here when needed in the future

  return filtered;
};

// =============================================
// CLEAN ZUSTAND STORE
// =============================================

export const useFilterStore = create<FilterState & FilterActions>()(
  devtools(
    (set) => ({
      // === INITIAL STATE ===
      category: "Buy",
      propertyType: null,
      location: {
        city: null,
        searchTerms: [],
        termTypes: [],
      },
      priceRange: {
        min: 0,
        max: Number.MAX_SAFE_INTEGER,
      },
      readinessType: "Any",
      viewCommercialOnly: false,
      bedsAndBaths: {
        bedrooms: [],
        bathrooms: [],
      },
      amenities: {
        selectedAmenities: [],
      },
      sortBy: "Featured",

      // === SIMPLE ACTIONS (Just update state!) ===
      setCategory: (category) => set({ category }, false, "setCategory"),

      setPropertyType: (propertyType) =>
        set({ propertyType }, false, "setPropertyType"),

      setLocation: (locationUpdate) =>
        set(
          (state) => ({
            location: { ...state.location, ...locationUpdate },
          }),
          false,
          "setLocation"
        ),

      setPriceRange: (priceRange) =>
        set({ priceRange }, false, "setPriceRange"),

      setReadinessType: (readinessType) =>
        set({ readinessType }, false, "setReadinessType"),

      setViewCommercialOnly: (viewCommercialOnly) =>
        set({ viewCommercialOnly }, false, "setViewCommercialOnly"),

      setBedsAndBaths: (bedsAndBaths) =>
        set({ bedsAndBaths }, false, "setBedsAndBaths"),

      setAmenities: (amenities) => set({ amenities }, false, "setAmenities"),

      // === UTILITY ACTIONS ===
      clearAllFilters: () =>
        set(
          {
            category: "Buy",
            propertyType: null,
            location: { city: null, searchTerms: [], termTypes: [] },
            priceRange: { min: 0, max: Number.MAX_SAFE_INTEGER },
            readinessType: "Any",
            viewCommercialOnly: false,
            bedsAndBaths: { bedrooms: [], bathrooms: [] },
            amenities: { selectedAmenities: [] },
          },
          false,
          "clearAllFilters"
        ),

      // Clear only filters that should be clearable (excludes location and readiness)
      clearClearableFilters: () =>
        set(
          {
            propertyType: null,
            priceRange: { min: 0, max: Number.MAX_SAFE_INTEGER },
            bedsAndBaths: { bedrooms: [], bathrooms: [] },
            amenities: { selectedAmenities: [] },
          },
          false,
          "clearClearableFilters"
        ),

      clearPriceFilter: () =>
        set(
          {
            priceRange: { min: 0, max: Number.MAX_SAFE_INTEGER },
          },
          false,
          "clearPriceFilter"
        ),

      clearPropertyTypeFilter: () =>
        set({ propertyType: null }, false, "clearPropertyTypeFilter"),

      clearBedsAndBathsFilter: () =>
        set(
          { bedsAndBaths: { bedrooms: [], bathrooms: [] } },
          false,
          "clearBedsAndBathsFilter"
        ),

      clearAmenitiesFilter: () =>
        set(
          { amenities: { selectedAmenities: [] } },
          false,
          "clearAmenitiesFilter"
        ),

      setSortBy: (sortBy) => set({ sortBy }, false, "setSortBy"),

      resetFiltersForCategory: (category) =>
        set(
          (state) => ({
            category,
            readinessType: category === "Buy" ? "Any" : state.readinessType,
          }),
          false,
          "resetFiltersForCategory"
        ),
    }),
    { name: "filter-store" }
  )
);
