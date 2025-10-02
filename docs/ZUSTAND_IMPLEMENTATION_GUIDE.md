# Clean Zustand Implementation Guide

## 🎯 **The Right Way: Simple & Stable**

This guide shows the **correct** way to implement centralized filter state using Zustand + React Native best practices.

## 🏗️ **Architecture Overview**

### **1. Simple Zustand Store**

- **Only raw filter values** (no computed properties with getters!)
- **Simple actions** that just update state
- **No circular dependencies** or complex logic in store

### **2. Pure Helper Functions**

- **Business logic outside store** in pure functions
- **`computeFilteredProperties()`** - takes state and exclusions, returns filtered array
- **Testable and reusable**

### **3. Component-Level Computation**

- **Custom hooks with `useMemo`** for caching
- **Components decide what to compute** and when
- **No infinite loops** - proper dependency arrays

## 📁 **File Structure**

```
src/
├── stores/
│   └── filterStore.ts          # Simple Zustand store
├── hooks/
│   └── useFilters.ts           # Computation hooks
├── lib/
│   └── queryClient.ts          # TanStack Query setup
└── components/
    ├── modals/
    │   ├── PriceRangeModal.tsx # Uses usePropertiesForPriceModal()
    │   └── PropertyTypeModal.tsx # Uses usePropertiesForPropertyTypeModal()
    └── SearchScreen.tsx         # Uses useFilteredProperties()
```

## 🚀 **How It Works**

### **Store: Simple State Only**

```typescript
// ✅ CORRECT: Simple state, simple actions
export const useFilterStore = create<FilterState & FilterActions>()(
  devtools((set, get) => ({
    // === RAW STATE VALUES ===
    category: "Buy",
    propertyType: null,
    location: { city: null, searchTerms: [] },
    priceRange: { min: 0, max: Number.MAX_SAFE_INTEGER },
    readinessType: "Any",

    // === SIMPLE ACTIONS ===
    setCategory: (category) => set({ category }),
    setPropertyType: (propertyType) => set({ propertyType }),
    // ... other simple setters
  }))
);
```

### **Pure Function: Business Logic**

```typescript
// ✅ CORRECT: Pure function outside store
export const computeFilteredProperties = (
  filters: FilterState,
  excludeFilters: FilterType[] = []
): Property[] => {
  let filtered = mockProperties;

  // Apply each filter conditionally
  if (!excludeFilters.includes("category")) {
    if (filters.category === "New projects") {
      filtered = filtered.filter((p) => p.propertyStatus === "New projects");
    }
  }

  if (!excludeFilters.includes("propertyType")) {
    if (filters.propertyType) {
      filtered = filtered.filter(
        (p) => p.propertyType === filters.propertyType
      );
    }
  }

  // ... other filters

  return filtered;
};
```

### **Custom Hooks: Component Computation**

```typescript
// ✅ CORRECT: useMemo for caching, proper dependencies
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
  ]);
};

// ✅ CORRECT: Equal Filter Treatment
export const usePropertiesForPriceModal = (): Property[] => {
  return useFilteredPropertiesExcluding(["price"]); // Exclude price filter
};
```

## 📱 **Component Usage Examples**

### **Main Search Screen**

```typescript
// ✅ CORRECT: Clean component using hooks
export default function SearchScreen() {
  // Get computed values from hooks
  const filteredProperties = useFilteredProperties();
  const propertyCount = usePropertyCount();
  const { setCategory, setPropertyType } = useFilterStore();

  return (
    <SafeAreaView>
      <Text>Found {propertyCount} properties</Text>

      <EivanButton title="Buy" onPress={() => setCategory("Buy")} />

      <FlatList
        data={filteredProperties}
        renderItem={({ item }) => <PropertyCard property={item} />}
      />
    </SafeAreaView>
  );
}
```

### **Property Type Modal**

```typescript
// ✅ CORRECT: Modal with Equal Filter Treatment
export default function PropertyTypeModal({ visible, onClose }) {
  const { propertyType, setPropertyType } = useFilterStore();
  const propertiesForModal = usePropertiesForPropertyTypeModal(); // Excludes propertyType
  const [tempSelection, setTempSelection] = useState(propertyType);

  // Calculate count with temp selection applied to modal's filtered properties
  const dynamicCount = useMemo(() => {
    let filtered = propertiesForModal;
    if (tempSelection) {
      filtered = filtered.filter((p) => p.propertyType === tempSelection);
    }
    return filtered.length;
  }, [tempSelection, propertiesForModal]);

  const handleApply = () => {
    setPropertyType(tempSelection);
    onClose();
  };

  return (
    <ModalLayout
      visible={visible}
      onClose={onClose}
      showResultsButton={{
        title: `Show ${dynamicCount} properties`,
        onPress: handleApply,
      }}
    >
      {/* Property type selection UI */}
    </ModalLayout>
  );
}
```

### **Price Range Modal**

```typescript
// ✅ CORRECT: Price modal with accurate counts
export default function PriceRangeModal({ visible, onClose }) {
  const { priceRange, setPriceRange } = useFilterStore();
  const propertiesForModal = usePropertiesForPriceModal(); // Excludes price
  const [tempRange, setTempRange] = useState(priceRange);

  // Calculate count with temp price applied to modal's filtered properties
  const dynamicCount = useMemo(() => {
    return propertiesForModal.filter(
      (p) => p.priceAED >= tempRange.min && p.priceAED <= tempRange.max
    ).length;
  }, [tempRange, propertiesForModal]);

  return (
    <ModalLayout
      visible={visible}
      onClose={onClose}
      showResultsButton={{
        title: `Show ${dynamicCount} properties`,
        onPress: () => {
          setPriceRange(tempRange);
          onClose();
        },
      }}
    >
      {/* Price range slider UI */}
    </ModalLayout>
  );
}
```

## 🎯 **Equal Filter Treatment in Action**

### **Scenario: New Projects + Villa + Price Range**

```typescript
// 1. User selects "New projects" (4 properties remain)
setCategory("New projects");

// 2. User opens PropertyType modal
const propertiesForModal = usePropertiesForPropertyTypeModal();
// propertiesForModal = filtered by category ONLY = 4 New project properties
// Modal shows: "Villa (1)", "Apartment (2)", "Townhouse (1)"

// 3. User selects "Villa"
setPropertyType("Villa");

// 4. User opens Price modal
const propertiesForModal = usePropertiesForPriceModal();
// propertiesForModal = filtered by category + propertyType = 1 New project villa
// Modal shows accurate count based on that 1 villa's price

// 5. All modals always show correct counts! ✅
```

## ✨ **Key Benefits**

### **No Infinite Loops**

- ✅ No getters calling other getters
- ✅ No circular dependencies
- ✅ Proper `useMemo` dependencies

### **Perfect Synchronization**

- ✅ All modals show accurate counts
- ✅ Filter states always in sync
- ✅ Equal treatment for all filters

### **Simple & Maintainable**

- ✅ Easy to understand and debug
- ✅ Easy to add new filters
- ✅ Follows React Native best practices

### **Performance Optimized**

- ✅ Components only re-render when needed
- ✅ Expensive computations cached with `useMemo`
- ✅ Selective subscriptions to store slices

## 🔮 **Ready for Backend**

When your API is ready:

```typescript
// Enable TanStack Query
export const usePropertiesQuery = (enabled: boolean = true) => {
  return useQuery({
    queryKey: ["properties"],
    queryFn: fetchProperties,
    enabled,
  });
};

// Use in components
const { data: serverProperties, isLoading } = usePropertiesQuery();
// Filter server data instead of mock data
```

## 📝 **Migration Checklist**

- [ ] ✅ Created clean Zustand store (no getters!)
- [ ] ✅ Created computation hooks with `useMemo`
- [ ] ✅ Set up TanStack Query for future
- [ ] 🟡 Update search screen to use new hooks
- [ ] 🟡 Update modals to use Equal Filter Treatment
- [ ] 🟡 Test all filter combinations
- [ ] 🟡 Verify no infinite loops

**This is the correct, stable approach for React Native!** 🚀
