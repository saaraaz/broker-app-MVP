import { Property, PropertyTag } from "@/src/types/property";

// TODO: Make this configurable - single source of truth for "new" property threshold
export const NEW_PROPERTY_THRESHOLD_DAYS = 7;

/**
 * Calculates all tags for a property - both dynamic (calculated) and manual
 *
 * Dynamic tags are calculated based on property data:
 * - "VERIFIED" when isVerified is true
 * - "NEW PROJECT" when propertyStatus is "New projects"
 * - "COMPLETION: MMM YYYY" when completion date exists
 * - "NEW" when listedDaysAgo <= threshold
 *
 * Manual tags are added as-is from the additionalTags property
 * Verified status is added based on isVerified property
 */
export function calculatePropertyTags(
  property: Property,
  newPropertyThresholdDays: number = NEW_PROPERTY_THRESHOLD_DAYS
): PropertyTag[] {
  const tags: PropertyTag[] = [];

  // Dynamic tag: VERIFIED (based on isVerified property) - always first
  if (property.isVerified) {
    tags.push("VERIFIED");
  }

  // Dynamic tag: NEW PROJECT (based on property status) - add with completion
  if (property.propertyStatus === "New projects") {
    tags.push("NEW PROJECT");

    // Add completion date tag immediately after NEW PROJECT
    if (property.completion) {
      const monthNames = [
        "JAN",
        "FEB",
        "MAR",
        "APR",
        "MAY",
        "JUN",
        "JUL",
        "AUG",
        "SEP",
        "OCT",
        "NOV",
        "DEC",
      ];
      const monthName = monthNames[property.completion.month - 1];
      tags.push(`COMPLETION: ${monthName} ${property.completion.year}`);
    }
  }

  // Dynamic tag: NEW (based on listing date)
  if (property.listedDaysAgo <= newPropertyThresholdDays) {
    tags.push("NEW");
  }

  // Add manual tags (HOT OFFER, ON SALE, etc.)
  if (property.additionalTags) {
    tags.push(...property.additionalTags);
  }

  return tags;
}

/**
 * Gets all tags for a property including both calculated and manual ones
 * This is the main function to use when displaying property tags
 */
export function getPropertyTags(
  property: Property,
  newPropertyThresholdDays?: number
): PropertyTag[] {
  // Use only the new clean structure - no backward compatibility
  return calculatePropertyTags(property, newPropertyThresholdDays);
}

/**
 * Checks if a property has a specific tag (calculated or manual)
 */
export function hasPropertyTag(
  property: Property,
  tagToCheck: string,
  newPropertyThresholdDays?: number
): boolean {
  const allTags = getPropertyTags(property, newPropertyThresholdDays);
  return allTags.includes(tagToCheck);
}
