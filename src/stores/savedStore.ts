import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Property } from "@/src/types";

export interface SavedList {
  id: string;
  name: string;
  createdAt: Date;
  properties: SavedProperty[];
}

export interface SavedProperty {
  property: Property;
  savedAt: Date;
}

export type SavedSortOption =
  | "Recently saved"
  | "Listing date by newest"
  | "Price (low to high)"
  | "Price (high to low)";

export const SAVED_SORT_OPTIONS: SavedSortOption[] = [
  "Recently saved",
  "Listing date by newest",
  "Price (low to high)",
  "Price (high to low)",
];

interface SavedState {
  savedLists: SavedList[];
  defaultListId: string | null;
  // UI state for modals
  isCreateListModalVisible: boolean;
  isSaveToListModalVisible: boolean;
  currentPropertyToSave: Property | null;
  // Computed state
  isPropertySaved: (propertyId: string) => boolean;
  getSavedPropertyList: (propertyId: string) => SavedList | null;
  getTotalSavedCount: () => number;
  getRecentThumbnails: (listId: string, count?: number) => Property[];
}

interface SavedActions {
  createList: (name: string) => SavedList;
  deleteList: (listId: string) => void;
  renameList: (listId: string, newName: string) => void;
  setDefaultList: (listId: string) => void;
  saveProperty: (property: Property, listId?: string) => void;
  removeProperty: (propertyId: string, listId: string) => void;
  moveProperty: (
    propertyId: string,
    fromListId: string,
    toListId: string
  ) => void;
  sortListProperties: (listId: string, sortBy: SavedSortOption) => void;
  clearAllLists: () => void;
  clearStorage: () => Promise<void>;
  // UI actions for managing modal visibility
  openSaveToListModal: (property: Property) => void;
  closeSaveToListModal: () => void;
  openCreateListModal: () => void;
  closeCreateListModal: () => void;
}

type SavedStore = SavedState & SavedActions;

const generateId = () =>
  Date.now().toString(36) + Math.random().toString(36).substr(2);

// Sorting functions
const sortSavedProperties = (
  properties: SavedProperty[],
  sortBy: SavedSortOption
): SavedProperty[] => {
  const sorted = [...properties];

  switch (sortBy) {
    case "Recently saved":
      return sorted.sort((a, b) => {
        const dateA =
          a.savedAt instanceof Date ? a.savedAt : new Date(a.savedAt);
        const dateB =
          b.savedAt instanceof Date ? b.savedAt : new Date(b.savedAt);
        return dateB.getTime() - dateA.getTime();
      });

    case "Listing date by newest":
      return sorted.sort(
        (a, b) => a.property.listedDaysAgo - b.property.listedDaysAgo
      );

    case "Price (low to high)":
      return sorted.sort((a, b) => a.property.priceAED - b.property.priceAED);

    case "Price (high to low)":
      return sorted.sort((a, b) => b.property.priceAED - a.property.priceAED);

    default:
      return sorted;
  }
};

export const useSavedStore = create<SavedStore>()(
  devtools(
    persist(
      (set, get) => ({
        // Initial state
        savedLists: [],
        defaultListId: null,
        // UI state (not persisted)
        isCreateListModalVisible: false,
        isSaveToListModalVisible: false,
        currentPropertyToSave: null,

        // Computed state helpers
        isPropertySaved: (propertyId: string) => {
          const { savedLists } = get();
          return savedLists.some((list) =>
            list.properties.some((saved) => saved.property.id === propertyId)
          );
        },

        getSavedPropertyList: (propertyId: string) => {
          const { savedLists } = get();
          return (
            savedLists.find((list) =>
              list.properties.some((saved) => saved.property.id === propertyId)
            ) || null
          );
        },

        getTotalSavedCount: () => {
          const { savedLists } = get();
          return savedLists.reduce(
            (total, list) => total + list.properties.length,
            0
          );
        },

        getRecentThumbnails: (listId: string, count = 4) => {
          const { savedLists } = get();
          const list = savedLists.find((l) => l.id === listId);
          if (!list) return [];

          return list.properties
            .sort((a, b) => {
              const dateA =
                a.savedAt instanceof Date ? a.savedAt : new Date(a.savedAt);
              const dateB =
                b.savedAt instanceof Date ? b.savedAt : new Date(b.savedAt);
              return dateB.getTime() - dateA.getTime();
            })
            .slice(0, count)
            .map((saved) => saved.property);
        },

        // Actions
        createList: (name: string) => {
          const newList: SavedList = {
            id: generateId(),
            name: name.trim(),
            createdAt: new Date(),
            properties: [],
          };

          set(
            (state) => {
              const updatedLists = [...state.savedLists, newList];
              return {
                savedLists: updatedLists,
                // Set as default if it's the first list
                defaultListId: state.defaultListId || newList.id,
              };
            },
            false,
            "createList"
          );

          return newList;
        },

        deleteList: (listId: string) =>
          set(
            (state) => {
              const filteredLists = state.savedLists.filter(
                (list) => list.id !== listId
              );
              return {
                savedLists: filteredLists,
                // Clear default if we deleted the default list
                defaultListId:
                  state.defaultListId === listId
                    ? filteredLists.length > 0
                      ? filteredLists[0].id
                      : null
                    : state.defaultListId,
              };
            },
            false,
            "deleteList"
          ),

        renameList: (listId: string, newName: string) =>
          set(
            (state) => ({
              savedLists: state.savedLists.map((list) =>
                list.id === listId ? { ...list, name: newName.trim() } : list
              ),
            }),
            false,
            "renameList"
          ),

        setDefaultList: (listId: string) =>
          set({ defaultListId: listId }, false, "setDefaultList"),

        saveProperty: (property: Property, listId?: string) => {
          const state = get();
          const targetListId = listId || state.defaultListId;

          if (!targetListId) {
            console.warn("No target list specified and no default list exists");
            return;
          }

          const savedProperty: SavedProperty = {
            property,
            savedAt: new Date(),
          };

          set(
            (state) => ({
              savedLists: state.savedLists.map((list) =>
                list.id === targetListId
                  ? {
                      ...list,
                      properties: list.properties.some(
                        (saved) => saved.property.id === property.id
                      )
                        ? list.properties // Property already saved, don't duplicate
                        : [savedProperty, ...list.properties], // Add to beginning for recent-first order
                    }
                  : list
              ),
              // Update defaultListId to the list we just saved to
              defaultListId: targetListId,
            }),
            false,
            "saveProperty"
          );
        },

        removeProperty: (propertyId: string, listId: string) =>
          set(
            (state) => ({
              savedLists: state.savedLists.map((list) =>
                list.id === listId
                  ? {
                      ...list,
                      properties: list.properties.filter(
                        (saved) => saved.property.id !== propertyId
                      ),
                    }
                  : list
              ),
            }),
            false,
            "removeProperty"
          ),

        moveProperty: (
          propertyId: string,
          fromListId: string,
          toListId: string
        ) => {
          const state = get();
          const fromList = state.savedLists.find((l) => l.id === fromListId);
          const savedProperty = fromList?.properties.find(
            (s) => s.property.id === propertyId
          );

          if (!savedProperty) return;

          // Remove from source list and add to target list
          set(
            (state) => ({
              savedLists: state.savedLists.map((list) => {
                if (list.id === fromListId) {
                  return {
                    ...list,
                    properties: list.properties.filter(
                      (saved) => saved.property.id !== propertyId
                    ),
                  };
                } else if (list.id === toListId) {
                  return {
                    ...list,
                    properties: [
                      { ...savedProperty, savedAt: new Date() },
                      ...list.properties,
                    ],
                  };
                }
                return list;
              }),
              // Update defaultListId to the list we moved to
              defaultListId: toListId,
            }),
            false,
            "moveProperty"
          );
        },

        sortListProperties: (listId: string, sortBy: SavedSortOption) =>
          set(
            (state) => ({
              savedLists: state.savedLists.map((list) =>
                list.id === listId
                  ? {
                      ...list,
                      properties: sortSavedProperties(list.properties, sortBy),
                    }
                  : list
              ),
            }),
            false,
            "sortListProperties"
          ),

        clearAllLists: () =>
          set({ savedLists: [], defaultListId: null }, false, "clearAllLists"),

        // Emergency function to clear corrupted storage
        clearStorage: async () => {
          try {
            await AsyncStorage.removeItem("eivan-saved-storage");
            set({ savedLists: [], defaultListId: null }, false, "clearStorage");
          } catch (error) {
            console.error("Failed to clear storage:", error);
          }
        },

        // UI actions for modal management
        openSaveToListModal: (property: Property) => {
          set(
            {
              isSaveToListModalVisible: true,
              currentPropertyToSave: property,
            },
            false,
            "openSaveToListModal"
          );
        },

        closeSaveToListModal: () => {
          set(
            {
              isSaveToListModalVisible: false,
              currentPropertyToSave: null,
            },
            false,
            "closeSaveToListModal"
          );
        },

        openCreateListModal: () => {
          set(
            {
              isCreateListModalVisible: true,
              isSaveToListModalVisible: false,
            },
            false,
            "openCreateListModal"
          );
        },

        closeCreateListModal: () => {
          set(
            {
              isCreateListModalVisible: false,
            },
            false,
            "closeCreateListModal"
          );
        },
      }),
      {
        name: "eivan-saved-storage", // Unique name for this store
        storage: {
          getItem: async (name: string) => {
            const str = await AsyncStorage.getItem(name);
            if (!str) return null;

            return JSON.parse(str, (key, val) => {
              if (val && typeof val === "object" && val.__type === "Date") {
                return new Date(val.value);
              }
              return val;
            });
          },
          setItem: async (name: string, value: any) => {
            const str = JSON.stringify(value, (key, val) => {
              if (val instanceof Date) {
                return { __type: "Date", value: val.toISOString() };
              }
              return val;
            });
            await AsyncStorage.setItem(name, str);
          },
          removeItem: async (name: string) => {
            await AsyncStorage.removeItem(name);
          },
        },
        // Only persist the data we want to keep
        partialize: (state) => ({
          savedLists: state.savedLists,
          defaultListId: state.defaultListId,
        }),
      }
    ),
    { name: "saved-store" }
  )
);
