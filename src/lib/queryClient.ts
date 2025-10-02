import { QueryClient } from "@tanstack/react-query";
import { AppState } from "react-native";
import type { AppStateStatus } from "react-native";

// =============================================
// REACT NATIVE OPTIMIZED QUERY CLIENT
// =============================================

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // React Native specific optimizations
      staleTime: 5 * 60 * 1000, // 5 minutes
      gcTime: 10 * 60 * 1000, // 10 minutes (was cacheTime)
      retry: 2,
      refetchOnWindowFocus: false, // Not applicable in React Native
      refetchOnReconnect: true, // Refetch when network reconnects
      refetchOnMount: true,
    },
    mutations: {
      retry: 1,
    },
  },
});

// =============================================
// REACT NATIVE APP STATE INTEGRATION
// =============================================

/**
 * Setup query client to work properly with React Native app lifecycle
 * Call this in your root component
 */
export const useSetupQueryClient = () => {
  const handleAppStateChange = (nextAppState: AppStateStatus) => {
    // When app comes to foreground, invalidate and refetch
    if (nextAppState === "active") {
      queryClient.invalidateQueries();
    }
  };

  // Listen to app state changes
  const subscription = AppState.addEventListener(
    "change",
    handleAppStateChange
  );

  // Cleanup function
  return () => {
    subscription?.remove();
  };
};

// =============================================
// FUTURE API HOOKS (Currently disabled)
// =============================================

/**
 * Hook for fetching properties from API
 * Currently returns mock data, ready for backend integration
 */
export const usePropertiesQuery = () => {
  // Placeholder for future API integration
  // For now, we use the Zustand store with mock data

  // return useQuery({
  //   queryKey: ['properties'],
  //   queryFn: fetchProperties,
  //   enabled,
  //   staleTime: 2 * 60 * 1000, // 2 minutes for property data
  // });

  return {
    data: [], // Empty for now - using Zustand store instead
    isLoading: false,
    error: null,
    refetch: () => Promise.resolve(),
  };
};

// =============================================
// QUERY KEYS (for consistency)
// =============================================

export const queryKeys = {
  properties: ["properties"] as const,
  propertyDetails: (id: string) => ["properties", id] as const,
  savedProperties: ["saved-properties"] as const,
  searchAlerts: ["search-alerts"] as const,
} as const;
