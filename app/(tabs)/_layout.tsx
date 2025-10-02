import React from "react";
import { Tabs } from "expo-router";
import { View } from "react-native";
import { colors } from "@/src/theme/tokens";
import { Search, Heart, ReceiptText, User } from "lucide-react-native";

function TabIcon({
  children,
  label,
}: {
  children: React.ReactNode;
  label: string;
}) {
  return (
    <View
      className="items-center justify-center"
      accessibilityRole="button"
      accessibilityLabel={label}
      style={{ minWidth: 48, minHeight: 48 }}
    >
      {children}
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      initialRouteName="search/index"
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.gold,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: {
          backgroundColor: colors.navy,
          borderTopColor: colors.slate,
        },
      }}
    >
      <Tabs.Screen
        name="search/index"
        options={{
          title: "Search",
          tabBarIcon: ({ color, size }) => (
            <TabIcon label="Search">
              <Search color={color} size={size} />
            </TabIcon>
          ),
        }}
      />
      <Tabs.Screen
        name="saved"
        options={{
          title: "Saved",
          tabBarIcon: ({ color, size }) => (
            <TabIcon label="Saved">
              <Heart color={color} size={size} />
            </TabIcon>
          ),
        }}
      />
      <Tabs.Screen
        name="transactions"
        options={{
          title: "Transactions",
          tabBarIcon: ({ color, size }) => (
            <TabIcon label="Transactions">
              <ReceiptText color={color} size={size} />
            </TabIcon>
          ),
        }}
      />
      <Tabs.Screen
        name="account"
        options={{
          title: "My Account",
          tabBarIcon: ({ color, size }) => (
            <TabIcon label="My Account">
              <User color={color} size={size} />
            </TabIcon>
          ),
        }}
      />
    </Tabs>
  );
}
