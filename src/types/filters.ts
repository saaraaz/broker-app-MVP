// Filter and search related types

export type BedroomOption =
  | "Studio"
  | "1"
  | "2"
  | "3"
  | "4"
  | "5"
  | "6"
  | "7"
  | "7+";

export type BathroomOption = "1" | "2" | "3" | "4" | "5" | "6" | "7" | "7+";

// Filter types - for user selections in search/filter modals
export type BedsAndBaths = {
  bedroomOptions: BedroomOption[];
  bathroomOptions: BathroomOption[];
};

export type PriceRange = {
  min: number;
  max: number;
};

// Mapping utilities to convert between property data (numbers) and filter options (strings)
export const mapBedsToFilterOption = (beds: number): BedroomOption => {
  if (beds === 0) return "Studio"; // Some studios have 0 bedrooms
  if (beds >= 7) return "7+";
  return beds.toString() as BedroomOption;
};

export const mapFilterOptionToBeds = (
  option: BedroomOption
): number | { min: number; max?: number } => {
  if (option === "Studio") return 0; // Or could be { min: 0, max: 1 }
  if (option === "7+") return { min: 7 };
  return parseInt(option, 10);
};

export const mapBathsToFilterOption = (baths: number): BathroomOption => {
  if (baths >= 7) return "7+";
  return Math.max(1, baths).toString() as BathroomOption; // Minimum 1 bathroom
};

export const mapFilterOptionToBaths = (
  option: BathroomOption
): number | { min: number; max?: number } => {
  if (option === "7+") return { min: 7 };
  return parseInt(option, 10);
};

// Helper function to check if a property matches bedroom filter selections
export const propertyMatchesBedroomFilter = (
  propertyBeds: number,
  selectedOptions: BedroomOption[]
): boolean => {
  if (selectedOptions.length === 0) return true;

  return selectedOptions.some((option) => {
    if (option === "Studio") return propertyBeds === 0;
    if (option === "7+") return propertyBeds >= 7;
    return propertyBeds === parseInt(option, 10);
  });
};

// Helper function to check if a property matches bathroom filter selections
export const propertyMatchesBathroomFilter = (
  propertyBaths: number,
  selectedOptions: BathroomOption[]
): boolean => {
  if (selectedOptions.length === 0) return true;

  return selectedOptions.some((option) => {
    if (option === "7+") return propertyBaths >= 7;
    return propertyBaths === parseInt(option, 10);
  });
};

// Future filter types can be added here:
// export type PropertyTypeFilter = PropertyType[];
// export type AmenityFilter = {
//   selected: PopularAmenity[];
// };
