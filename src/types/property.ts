export type ListingType = "Buy" | "Rent"; // Future: Add rent support

export type PropertyStatus = "New projects" | null; // Special status for new developments

export type ReadinessType = "Off-plan" | "Ready"; // Property readiness status

export type PropertyTag = string;

export type CompletionDate = {
  month: number; // 1-12
  year: number;
};

export type PropertyType =
  | "Apartment"
  | "Villa"
  | "Townhouse"
  | "Penthouse"
  | "Compound"
  | "Duplex"
  | "Full Floor"
  | "Half Floor"
  | "Whole Building"
  | "Land"
  | "Bulk Rent Unit"
  | "Bulk Sale Unit"
  | "Bungalow"
  | "Hotel & Hotel Apartment";

export type PropertyAddress = {
  buildingName?: string;
  streetAddress: string;
  area: string; // Neighborhood (Downtown Dubai, Marina, etc.)
  city: string; // Dubai, Abu Dhabi, Sharjah TODO: add other cities
  emirate: string; // Dubai, Abu Dhabi, Sharjah (for clarity)
  country: string; // UAE
  coordinates?: {
    latitude: number;
    longitude: number;
  };
};

export type PopularAmenity =
  | "Balcony"
  | "Central A/C"
  | "Maids Room"
  | "Pets Allowed"
  | "Private Pool"
  | "View of Water";

export type InPropertyAmenity =
  | "Built in Wardrobes"
  | "Kitchen Appliances"
  | "Mezzanine"
  | "Networked"
  | "Private Gym"
  | "Private Jacuzzi"
  | "Study"
  | "Vastu-compliant"
  | "View of Landmark"
  | "Walk-in Closet";

export type BuildingCommunityAmenity =
  | "Children's Play Area"
  | "Children's Pool"
  | "Concierge"
  | "Conference room"
  | "Covered Parking"
  | "Dining in building"
  | "Lobby in Building"
  | "Maid Service"
  | "Pantry"
  | "Security"
  | "Shared Gym"
  | "Shared Pool"
  | "Shared Spa";

export type OutdoorGardenAmenity = "Barbecue Area" | "Private Garden";

export type PropertyAmenities = {
  popular: PopularAmenity[];
  inProperty: InPropertyAmenity[];
  buildingCommunity: BuildingCommunityAmenity[];
  outdoorGarden: OutdoorGardenAmenity[];
};

export type Property = {
  id: string;
  title: string;
  priceAED: number;
  beds: number;
  baths: number;
  sizeSqft: number;
  areaName: string; // Keep for neighborhood filtering (Downtown Dubai, Marina, etc.)
  address: PropertyAddress; // Full structured address
  propertyType: PropertyType;
  images: string[];
  // Listing and status system
  listingType: ListingType; // Buy | Rent (all current properties are Buy)
  propertyStatus?: PropertyStatus; // "New projects" for special developments
  readinessStatus?: ReadinessType[]; // Can have both "Off-plan" and "Ready" or just one
  completion?: CompletionDate; // Required when propertyStatus is "New projects"
  tags?: PropertyTag[]; // Display tags like "NEW", "HOT OFFER", "VERIFIED", etc.
  agent: {
    name: string;
    isSuperAgent?: boolean;
  };
  isPremium?: boolean; // TODO: Clarify the purpose of all the boolean tags
  isFeatured?: boolean; // Used for "Featured" sorting
  isVerified?: boolean;
  listedDaysAgo: number;
  amenities?: PropertyAmenities;
  additionalTags?: PropertyTag[]; // Tags that are manually set (HOT OFFER, ON SALE, etc.)
};
