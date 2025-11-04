import {
  SafeAreaView,
  View,
  Text,
  FlatList,
  Pressable,
  Modal,
  TextInput,
  ScrollView,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import {
  ChevronDown,
  Filter,
  Search,
  X,
  ArrowUpDown,
  Map,
  List,
} from "lucide-react-native";
import PropertyCard from "@/src/components/PropertyCard";
import {
  PriceRangeModal,
  CategoryModal,
  PropertyTypeModal,
  BedsAndBathsModal,
  AmenitiesModal,
} from "@/src/components/filter";
import { SortModal } from "@/src/components/sort";
import { PropertyMapView } from "@/src/components/map";
import BrokerButton from "@/src/components/BrokerButton";
import BrokerChip from "@/src/components/BrokerChip";
import {
  SearchModalLayout,
  SearchSuggestions,
  PropertiesNearMe,
  RecentSearches,
  PopularLocations,
  PopularSearches,
} from "@/src/components/search";
import { ReadinessType, Property } from "@/src/types";
import { colors } from "@/src/theme/tokens";
import { useState, useRef, useMemo, useEffect } from "react";
import { mockProperties } from "@/src/data/mockProperties";

import { useFilterStore } from "@/src/stores/filterStore";
import { useSavedStore } from "@/src/stores/savedStore";
import {
  useFilteredProperties,
  usePropertyCount,
  useIsFilterActive,
  useClearableFiltersExist,
  useFilterBadgeCount,
} from "@/src/hooks/useFilters";
import {
  getSearchBarDisplayText,
  getFilterButtonTitle,
  sortProperties,
} from "@/src/utils/search";
import {
  getPropertyTags,
  NEW_PROPERTY_THRESHOLD_DAYS,
} from "@/src/utils/propertyTags";

export default function SearchScreen() {
  const {
    category,
    readinessType,
    propertyType,
    priceRange,
    bedsAndBaths,
    amenities,
    sortBy,
    setCategory,
    setReadinessType,
    setLocation,
    clearClearableFilters,
  } = useFilterStore();

  const filteredProperties = useFilteredProperties();
  const propertyCount = usePropertyCount();

  // Apply sorting to filtered properties
  const sortedAndFilteredProperties = useMemo(() => {
    return sortProperties(filteredProperties, sortBy);
  }, [filteredProperties, sortBy]);

  // Calculate actual new properties count using tag system
  const newPropertiesCount = useMemo(() => {
    return filteredProperties.filter((property) => {
      const tags = getPropertyTags(property, NEW_PROPERTY_THRESHOLD_DAYS);
      return tags.includes("NEW");
    }).length;
  }, [filteredProperties]);

  // Check if filters are active for button states
  const isPriceFilterActive = useIsFilterActive("price");
  const isPropertyTypeFilterActive = useIsFilterActive("propertyType");
  const isBedsAndBathsFilterActive = useIsFilterActive("bedsAndBaths");
  const isAmenitiesFilterActive = useIsFilterActive("amenities");

  const hasClearableFilters = useClearableFiltersExist();
  const filterBadgeCount = useFilterBadgeCount();

  // ✅ KEEP: UI-only state (not filter-related)
  const [isSearchModalVisible, setSearchModalVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCity, setSelectedCity] = useState<string | null>(null);
  const [selectedSearchTerms, setSelectedSearchTerms] = useState<string[]>([]);
  const [selectedTermTypes, setSelectedTermTypes] = useState<
    ("city" | "area")[]
  >([]);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [showInfoMessage, setShowInfoMessage] = useState(false);
  const [isPriceModalVisible, setPriceModalVisible] = useState(false);
  const [isCategoryModalVisible, setCategoryModalVisible] = useState(false);
  const [isPropertyTypeModalVisible, setPropertyTypeModalVisible] =
    useState(false); // Keep for now
  const [isBedsAndBathsModalVisible, setBedsAndBathsModalVisible] =
    useState(false);
  const [isAmenitiesModalVisible, setAmenitiesModalVisible] = useState(false);
  const [isSortModalVisible, setSortModalVisible] = useState(false);
  const [viewMode, setViewMode] = useState<"list" | "map">("list");

  const searchInputRef = useRef<TextInput>(null);
  const sortButtonRef = useRef<View>(null);

  const { location } = useFilterStore();
  const {
    removeProperty,
    isPropertySaved,
    getSavedPropertyList,
    openSaveToListModal,
  } = useSavedStore();

  // Sync local UI state with store state for search modal
  useEffect(() => {
    if (location.city !== selectedCity) {
      setSelectedCity(location.city);
    }
    if (
      JSON.stringify(location.searchTerms) !==
      JSON.stringify(selectedSearchTerms)
    ) {
      setSelectedSearchTerms(location.searchTerms);
    }
    if (
      JSON.stringify(location.termTypes) !== JSON.stringify(selectedTermTypes)
    ) {
      setSelectedTermTypes(location.termTypes as ("city" | "area")[]);
    }
  }, [location.city, location.searchTerms, location.termTypes]);

  // Generate search suggestions based on query
  const searchSuggestions = useMemo(() => {
    if (!searchQuery) return [];

    const query = searchQuery.toLowerCase();
    const suggestions: Array<{
      id: string;
      name: string;
      type: "area" | "city";
      city?: string;
    }> = [];

    // Add unique areas and cities that match query
    const addedNames = new Set<string>();

    mockProperties.forEach((property) => {
      // Check area names
      if (
        property.address.area.toLowerCase().includes(query) &&
        !addedNames.has(property.address.area)
      ) {
        suggestions.push({
          id: `area-${property.address.area}`,
          name: property.address.area,
          type: "area",
          city: property.address.city,
        });
        addedNames.add(property.address.area);
      }

      // Check city names
      if (
        property.address.city.toLowerCase().includes(query) &&
        !addedNames.has(property.address.city)
      ) {
        suggestions.push({
          id: `city-${property.address.city}`,
          name: property.address.city,
          type: "city",
        });
        addedNames.add(property.address.city);
      }
    });

    return suggestions.slice(0, 6); // Limit to 6 suggestions
  }, [searchQuery]);
  const handlePropertyPress = () => {
    // TODO: Navigate to property details
  };

  const handleHeartPress = (property: Property) => {
    const isSaved = isPropertySaved(property.id);

    if (isSaved) {
      // Remove from saved
      const savedList = getSavedPropertyList(property.id);
      if (savedList) {
        removeProperty(property.id, savedList.id);
      }
    } else {
      // Save property - always open modal to let user choose list
      openSaveToListModal(property);
    }
  };

  const renderProperty = ({ item }: { item: Property }) => (
    <PropertyCard
      testID={`property-card-${item.id}`}
      property={item}
      onPress={handlePropertyPress}
      onHeartPress={handleHeartPress}
      isSaved={isPropertySaved(item.id)}
    />
  );

  const MainFilterButton = () => {
    return (
      <BrokerButton
        testID="category-filter-button"
        title={category}
        variant="selection-dark"
        size="md"
        selected={true}
        rightIcon={<ChevronDown size={16} color={colors.semantic.interactive.default} />}
        onPress={() => setCategoryModalVisible(true)}
        accessibilityLabel={`Select category filter`}
      />
    );
  };

  const AdditionalFilterButton = ({
    title,
    onPress,
  }: {
    title: string;
    onPress?: () => void;
  }) => {
    let isSelected = false;
    if (title === "Property Type") {
      isSelected = isPropertyTypeFilterActive;
    } else if (title === "Price") {
      isSelected = isPriceFilterActive;
    } else if (title === "Beds & Baths") {
      isSelected = isBedsAndBathsFilterActive;
    } else if (title === "Amenities") {
      isSelected = isAmenitiesFilterActive;
    }
    // Add other filter types as needed...

    // Get dynamic button title
    const buttonTitle = getFilterButtonTitle(
      title,
      propertyType,
      priceRange,
      bedsAndBaths,
      amenities
    );

    return (
      <BrokerButton
        testID={`${title.toLowerCase().replace(/\s+/g, "-")}-filter-button`}
        title={buttonTitle}
        variant="selection-dark"
        size="md"
        selected={isSelected}
        rightIcon={
          <ChevronDown
            size={16}
            color={isSelected ? colors.semantic.interactive.default : colors.semantic.text.secondary}
          />
        }
        onPress={() => {
          if (onPress) {
            // Use external onPress handler (for modal-based filters)
            onPress();
          }
        }}
        accessibilityLabel={`Filter by ${title}`}
      />
    );
  };

  const ReadinessTypeButton = ({ title }: { title: "Any" | ReadinessType }) => {
    const isSelected = readinessType === title;
    return (
      <View className="flex-1 px-1">
        <BrokerButton
          testID={`readiness-${title.toLowerCase()}-button`}
          title={title}
          variant="selection-secondary"
          size="sm"
          selected={isSelected}
          onPress={() => {
            setReadinessType(title);
          }}
          accessibilityLabel={`Filter by ${title} properties`}
        />
      </View>
    );
  };

  return (
    <SafeAreaView className="flex-1" style={{ backgroundColor: colors.palette.neutral[950] }}>
      <StatusBar style="light" backgroundColor={colors.palette.neutral[950]} />
      {/* Search Bar */}
      <View className="px-4 pt-4 pb-3">
        <View className="flex-row items-center">
          <Pressable
            testID="search-bar-button"
            className="flex-1 h-12 rounded-lg px-4 flex-row items-center mr-3"
            style={{
              backgroundColor: colors.semantic.background.inverse,
              borderWidth: 1,
              borderColor: colors.palette.neutral[300]
            }}
            onPress={() => setSearchModalVisible(true)}
            accessibilityRole="button"
            accessibilityLabel="Open search"
          >
            <Search size={20} color={colors.semantic.text.secondary} />
            {selectedSearchTerms.length > 0 || selectedCity ? (
              <View className="flex-1 flex-row items-center justify-between ml-3">
                <Text className="font-body" style={{ color: colors.palette.neutral[800] }}>
                  {getSearchBarDisplayText(selectedCity, selectedSearchTerms)}
                </Text>
                <Pressable
                  testID="clear-search-button"
                  onPress={() => {
                    setSelectedSearchTerms([]);
                    setSelectedCity(null);
                    setSelectedTermTypes([]);
                  }}
                  className="w-6 h-6 rounded-full items-center justify-center"
                  style={{ backgroundColor: colors.palette.neutral[400] }}
                  accessibilityRole="button"
                  accessibilityLabel="Clear search"
                >
                  <X size={14} color="white" />
                </Pressable>
              </View>
            ) : (
              <Text className="font-body ml-3" style={{ color: colors.semantic.text.secondary }}>
                City, area or building
              </Text>
            )}
          </Pressable>
          <View className="relative">
            <BrokerButton
              testID="filter-options-button"
              title=""
              variant="action-primary"
              size="md"
              onPress={() => {
                // TODO: Add filter functionality
              }}
              accessibilityLabel="Filter options"
              rightIcon={<Filter size={20} color={colors.palette.neutral[50]} />}
              styleOverrides={{
                paddingX: 12,
                paddingY: 10,
              }}
            />
            {filterBadgeCount > 0 && (
              <View className="absolute -top-1 -right-1 rounded-full w-5 h-5 items-center justify-center shadow-sm" style={{ backgroundColor: colors.palette.info, borderWidth: 1, borderColor: colors.semantic.background.inverse }}>
                <Text className="text-xs font-bold leading-none" style={{ color: colors.semantic.text.primary }}>
                  {filterBadgeCount}
                </Text>
              </View>
            )}
          </View>
        </View>
      </View>

      {/* Filter Buttons */}
      <View className="pb-4">
        {/* Main filter row - horizontally scrollable */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 16, gap: 12 }}
          className="mb-3"
        >
          <MainFilterButton />
          <AdditionalFilterButton
            title="Property Type"
            onPress={() => setPropertyTypeModalVisible(true)}
          />
          <AdditionalFilterButton
            title="Price"
            onPress={() => setPriceModalVisible(true)}
          />
          <AdditionalFilterButton
            title="Beds & Baths"
            onPress={() => setBedsAndBathsModalVisible(true)}
          />
          <AdditionalFilterButton
            title="Amenities"
            onPress={() => setAmenitiesModalVisible(true)}
          />

          {/* Clear All Button - only shown when clearable filters exist */}
          {hasClearableFilters && (
            <BrokerButton
              testID="clear-all-filters-button"
              title="Clear all"
              variant="action-secondary"
              size="md"
              onPress={clearClearableFilters}
              accessibilityLabel="Clear all filters"
              styleOverrides={{
                paddingX: 2,
              }}
            />
          )}
        </ScrollView>

        {/* Readiness type buttons - only visible when Buy is selected */}
        {category === "Buy" && (
          <View className="mx-4 mt-2 rounded-lg px-2 py-2" style={{ backgroundColor: colors.semantic.surface.default }}>
            <View className="flex-row">
              <ReadinessTypeButton title="Any" />
              <ReadinessTypeButton title="Off-plan" />
              <ReadinessTypeButton title="Ready" />
            </View>
          </View>
        )}
      </View>

      {/* Separator Line */}
      <View className="h-px mb-4" style={{ backgroundColor: colors.semantic.interactive.default }} />

      {/* Property Count and Featured Button */}
      <View className="px-4 pb-4 flex-row justify-between items-center">
        <View>
          <Text className="text-lg font-body" style={{ color: colors.palette.neutral[50] }}>
            {propertyCount.toLocaleString()} Properties
          </Text>
          {newPropertiesCount > 0 && (
            <View className="flex-row items-center mt-1">
              <BrokerChip
                title={`${newPropertiesCount} new`}
                size="sm"
                accessibilityLabel={`${newPropertiesCount} new properties`}
                styleOverrides={{
                  borderColor: colors.semantic.interactive.default,
                  borderWidth: 1,
                  paddingY: 2,
                }}
              />
            </View>
          )}
        </View>
        <View ref={sortButtonRef}>
          <BrokerButton
            testID="sort-button"
            title={sortBy}
            variant="action-primary"
            size="md"
            rightIcon={<ArrowUpDown size={16} color="white" />}
            onPress={() => setSortModalVisible(true)}
            accessibilityLabel={`Sort options - currently sorted by ${sortBy}`}
          />
        </View>
      </View>

      {/* Property Feed - List or Map View */}
      {viewMode === "list" ? (
        <FlatList
          data={sortedAndFilteredProperties}
          renderItem={renderProperty}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingBottom: 24 }}
          showsVerticalScrollIndicator={false}
          accessibilityLabel="Property listings"
        />
      ) : (
        <PropertyMapView properties={sortedAndFilteredProperties} />
      )}

      {/* Floating Map/List Toggle Button */}
      <View className="absolute bottom-10 left-0 right-0 z-10 items-center">
        <BrokerButton
          testID="view-mode-toggle-button"
          title={viewMode === "list" ? "Map" : "List"}
          variant="action-primary"
          size="lg"
          onPress={() => setViewMode(viewMode === "list" ? "map" : "list")}
          accessibilityLabel={
            viewMode === "list" ? "Switch to map view" : "Switch to list view"
          }
          rightIcon={
            viewMode === "list" ? (
              <Map size={20} color={colors.palette.neutral[50]} />
            ) : (
              <List size={20} color={colors.palette.neutral[50]} />
            )
          }
          styleOverrides={{
            shadowColor: "#000000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.25,
            shadowRadius: 4,
            elevation: 5,
            paddingY: 8,
          }}
        />
      </View>

      {/* Search Modal */}
      <Modal
        visible={isSearchModalVisible}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setSearchModalVisible(false)}
      >
        <SearchModalLayout
          onClose={() => {
            // Clear all selections and return to main screen
            setSelectedCity(null);
            setSelectedSearchTerms([]);
            setSelectedTermTypes([]);
            //  Update store when clearing location
            setLocation({
              city: null,
              searchTerms: [],
              termTypes: [],
            });
            setSearchQuery("");
            setShowInfoMessage(false);
            setSearchModalVisible(false);
          }}
          searchQuery={searchQuery}
          onSearchQueryChange={setSearchQuery}
          searchInputRef={searchInputRef}
          isSearchFocused={isSearchFocused}
          onSearchFocus={() => setIsSearchFocused(true)}
          onSearchBlur={() => setIsSearchFocused(false)}
          selectedCity={selectedCity}
          onCitySelect={(city) => {
            setSelectedCity(city);
            // Update store when city is selected
            setLocation({
              city: city,
              searchTerms: selectedSearchTerms,
              termTypes: selectedTermTypes,
            });
            searchInputRef.current?.blur();
          }}
          selectedSearchTerms={selectedSearchTerms}
          selectedTermTypes={selectedTermTypes}
          onRemoveSearchTerm={(index) => {
            const newTerms = selectedSearchTerms.filter((_, i) => i !== index);
            const newTypes = selectedTermTypes.filter((_, i) => i !== index);
            setSelectedSearchTerms(newTerms);
            setSelectedTermTypes(newTypes);
            // Update store when removing search term
            setLocation({
              city: selectedCity,
              searchTerms: newTerms,
              termTypes: newTypes,
            });
          }}
          onCloseInfoMessage={() => setShowInfoMessage(false)}
          propertyCount={propertyCount}
          onShowProperties={() => {
            // If user typed something but didn't select, clear the query
            if (searchQuery.length > 0) {
              setSearchQuery("");
            }
            setShowInfoMessage(false);
            setSearchModalVisible(false);
          }}
        >
          {searchQuery.length > 0 ? (
            <SearchSuggestions
              suggestions={searchSuggestions}
              onSelectSuggestion={(suggestion) => {
                if (suggestion.type === "city") {
                  setSelectedCity(suggestion.name);
                  //  Update store when selecting city from suggestions
                  setLocation({
                    city: suggestion.name,
                    searchTerms: selectedSearchTerms,
                    termTypes: selectedTermTypes,
                  });
                } else {
                  if (!selectedSearchTerms.includes(suggestion.name)) {
                    const newTerms = [...selectedSearchTerms, suggestion.name];
                    const newTypes: ("city" | "area")[] = [
                      ...selectedTermTypes,
                      "area",
                    ];
                    setSelectedSearchTerms(newTerms);
                    setSelectedTermTypes(newTypes);
                    //  Update store when adding search term
                    setLocation({
                      city: selectedCity,
                      searchTerms: newTerms,
                      termTypes: newTypes,
                    });
                  }
                }
                setSearchQuery("");
                searchInputRef.current?.blur();
                setShowInfoMessage(false);
              }}
            />
          ) : selectedCity && selectedSearchTerms.length === 0 ? (
            <PopularLocations selectedCity={selectedCity} />
          ) : selectedSearchTerms.length >= 1 ? (
            <PopularSearches
              selectedSearchTerms={selectedSearchTerms}
              showInfoMessage={showInfoMessage}
              onToggleInfoMessage={() => setShowInfoMessage(!showInfoMessage)}
              onCloseInfoMessage={() => setShowInfoMessage(false)}
            />
          ) : (
            <View className="flex-1" style={{ backgroundColor: colors.palette.neutral[50] }}>
              <PropertiesNearMe />
              <RecentSearches
                onSelectCity={(city) => {
                  setSelectedCity(city);
                  searchInputRef.current?.blur();
                  setShowInfoMessage(false);
                }}
                onSelectArea={(area) => {
                  if (!selectedSearchTerms.includes(area)) {
                    setSelectedSearchTerms([...selectedSearchTerms, area]);
                    setSelectedTermTypes([...selectedTermTypes, "area"]);
                  }
                  searchInputRef.current?.blur();
                  setShowInfoMessage(false);
                }}
                onCloseInfoMessage={() => setShowInfoMessage(false)}
              />
            </View>
          )}
        </SearchModalLayout>
      </Modal>

      {/* Price Range Modal */}
      <PriceRangeModal
        visible={isPriceModalVisible}
        onClose={() => setPriceModalVisible(false)}
      />

      {/* Category Modal */}
      <CategoryModal
        visible={isCategoryModalVisible}
        onClose={() => setCategoryModalVisible(false)}
        onApply={(categoryType) => {
          // Handle Rent case - for now just close
          if (categoryType === "Rent") {
            setCategoryModalVisible(false);
            return;
          }

          setCategory(categoryType);
          // Note: viewCommercialOnly handled by store if needed

          // Reset readiness type when changing category
          setReadinessType("Any");

          setCategoryModalVisible(false);
        }}
        selectedCategory={category}
        viewCommercialOnly={false} // Temporary - can be removed
        propertyCount={propertyCount}
      />

      {/* Property Type Modal */}
      <PropertyTypeModal
        visible={isPropertyTypeModalVisible}
        onClose={() => setPropertyTypeModalVisible(false)}
      />

      {/* Beds & Baths Modal */}
      <BedsAndBathsModal
        visible={isBedsAndBathsModalVisible}
        onClose={() => setBedsAndBathsModalVisible(false)}
      />

      {/* Amenities Modal */}
      <AmenitiesModal
        visible={isAmenitiesModalVisible}
        onClose={() => setAmenitiesModalVisible(false)}
      />

      {/* Sort Modal */}
      <SortModal
        visible={isSortModalVisible}
        onClose={() => setSortModalVisible(false)}
        anchorRef={sortButtonRef}
      />
    </SafeAreaView>
  );
}
