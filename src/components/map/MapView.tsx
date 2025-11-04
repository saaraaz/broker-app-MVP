import React, { useMemo } from "react";
import { View, Text } from "react-native";
import MapView, { Marker, PROVIDER_GOOGLE, Region } from "react-native-maps";
import { Property } from "@/src/types";
import { colors } from "@/src/theme/tokens";

interface MapViewProps {
  properties: Property[];
}

export default function PropertyMapView({ properties }: MapViewProps) {
  // Calculate dynamic region based on properties
  const mapRegion: Region = useMemo(() => {
    // Filter properties that have coordinates
    const propertiesWithCoordinates = properties.filter(
      (property) => property.address.coordinates
    );

    if (propertiesWithCoordinates.length === 0) {
      // Default to Dubai if no properties
      return {
        latitude: 25.2048,
        longitude: 55.2708,
        latitudeDelta: 0.3,
        longitudeDelta: 0.3,
      };
    }

    if (propertiesWithCoordinates.length === 1) {
      // Single property - center on it with medium zoom
      const property = propertiesWithCoordinates[0];
      return {
        latitude: property.address.coordinates!.latitude,
        longitude: property.address.coordinates!.longitude,
        latitudeDelta: 0.05,
        longitudeDelta: 0.05,
      };
    }

    // Multiple properties - calculate bounding box
    const latitudes = propertiesWithCoordinates.map(
      (p) => p.address.coordinates!.latitude
    );
    const longitudes = propertiesWithCoordinates.map(
      (p) => p.address.coordinates!.longitude
    );

    const minLat = Math.min(...latitudes);
    const maxLat = Math.max(...latitudes);
    const minLng = Math.min(...longitudes);
    const maxLng = Math.max(...longitudes);

    const centerLat = (minLat + maxLat) / 2;
    const centerLng = (minLng + maxLng) / 2;

    // Add padding around the properties
    const latDelta = Math.max(maxLat - minLat + 0.02, 0.05);
    const lngDelta = Math.max(maxLng - minLng + 0.02, 0.05);

    return {
      latitude: centerLat,
      longitude: centerLng,
      latitudeDelta: latDelta,
      longitudeDelta: lngDelta,
    };
  }, [properties]);

  return (
    <View className="flex-1">
      <MapView
        provider={PROVIDER_GOOGLE}
        style={{ flex: 1 }}
        region={mapRegion}
        showsUserLocation={false}
        showsMyLocationButton={false}
        mapType="standard"
      >
        {properties.map((property) => {
          if (!property.address.coordinates) return null;

          return (
            <Marker
              key={property.id}
              coordinate={{
                latitude: property.address.coordinates.latitude,
                longitude: property.address.coordinates.longitude,
              }}
              title={property.title}
              description={`${property.priceAED.toLocaleString()} AED`}
              pinColor={colors.semantic.text.error}
            />
          );
        })}

        {/* Show message when no properties */}
        {properties.length === 0 && (
          <View className="absolute top-0 left-0 right-0 items-center">
            <View className="px-4 py-2 rounded-lg shadow-md" style={{ backgroundColor: colors.semantic.background.inverse }}>
              <Text className="font-body" style={{ color: colors.palette.neutral[600] }}>
                No properties found here.
              </Text>
            </View>
          </View>
        )}
      </MapView>
    </View>
  );
}
