import React, { useState } from "react";
import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  Pressable,
  Alert,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import {
  ChevronRight,
  Globe,
  Ruler,
  Bell,
  Users,
  Building2,
  TrendingUp,
  Search,
  Info,
  MessageSquare,
  HelpCircle,
  Languages,
  UserCircle,
} from "lucide-react-native";
import { router } from "expo-router";
import { colors } from "@/src/theme/tokens";
import { useUserStore } from "@/src/stores/userStore";
import { SignUpLoginModal } from "@/src/components/account";
import BrokerButton from "@/src/components/BrokerButton";

export default function AccountScreen() {
  const { user, isAuthenticated, logout } = useUserStore();
  const [isAuthModalVisible, setAuthModalVisible] = useState(false);

  const handleItemPress = (item: string) => {
    Alert.alert("Coming Soon", `${item} feature is not yet implemented.`);
  };

  const handleProfilePress = () => {
    if (isAuthenticated) {
      router.push("/account/personal-info");
    } else {
      handleSignUpLogin();
    }
  };

  const handleLogout = () => {
    Alert.alert("Log Out", "Are you sure you want to log out?", [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "Log Out",
        style: "destructive",
        onPress: () => {
          logout();
          Alert.alert("Logged Out", "You have been logged out successfully.");
        },
      },
    ]);
  };

  const handleSignUpLogin = () => {
    setAuthModalVisible(true);
  };

  const renderListItem = (
    icon: React.ReactNode,
    label: string,
    value?: string,
    onPress?: () => void
  ) => (
    <Pressable
      testID={`settings-${label.toLowerCase().replace(/\s+/g, "-")}`}
      onPress={onPress}
      className="flex-row items-center justify-between py-4 px-4 active:bg-gray-50"
      accessibilityRole="button"
      accessibilityLabel={label}
    >
      <View className="flex-row items-center flex-1">
        <View className="w-10 items-center">{icon}</View>
        <Text className="text-navy font-body text-base ml-2">{label}</Text>
      </View>
      <View className="flex-row items-center">
        {value && (
          <Text className="text-muted font-body text-sm mr-2">{value}</Text>
        )}
        <ChevronRight size={20} color={colors.muted} />
      </View>
    </Pressable>
  );

  const renderSeparator = () => <View className="h-px bg-gray-200 mx-4" />;

  return (
    <SafeAreaView className="flex-1 bg-cream">
      <StatusBar style="dark" backgroundColor={colors.cream} />

      {/* Header */}
      <View className="px-6 py-4 bg-cream">
        <Text className="text-navy font-display text-3xl font-semibold">
          My Account
        </Text>
      </View>

      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        {/* User Profile Card */}
        <View className="mx-4 mt-4 mb-6">
          <Pressable
            testID="profile-card-button"
            onPress={handleProfilePress}
            className="bg-white rounded-xl p-4 shadow-sm active:bg-gray-50"
            accessibilityRole="button"
            accessibilityLabel={
              isAuthenticated ? "View profile" : "Sign up or log in"
            }
          >
            <View className="flex-row items-center">
              {/* Avatar */}
              {isAuthenticated ? (
                <View className="w-16 h-16 rounded-full bg-gold items-center justify-center mr-4">
                  <Text className="text-white font-display text-2xl font-semibold">
                    {user?.name.charAt(0) || "U"}
                  </Text>
                </View>
              ) : (
                <View className="w-16 h-16 rounded-full bg-gray-200 items-center justify-center mr-4">
                  <UserCircle size={40} color={colors.muted} />
                </View>
              )}

              {/* User Info */}
              <View className="flex-1">
                {isAuthenticated ? (
                  <>
                    <Text className="text-navy font-body text-lg font-semibold">
                      {user?.name || "User"}
                    </Text>
                    <Text className="text-muted font-body text-sm mt-1">
                      {user?.email || "email@example.com"}
                    </Text>
                  </>
                ) : (
                  <>
                    <Text className="text-navy font-body text-lg font-semibold">
                      Sign up / Log In
                    </Text>
                    <Text className="text-muted font-body text-sm mt-1">
                      Save searches, sync saved{"\n"}properties, and more.
                    </Text>
                  </>
                )}
              </View>

              {/* Chevron */}
              <ChevronRight size={24} color={colors.muted} />
            </View>
          </Pressable>
        </View>

        {/* Settings Section */}
        <View className="mx-4 mb-6 bg-white rounded-xl shadow-sm overflow-hidden">
          {renderListItem(
            <Languages size={20} color={colors.navy} />,
            "Language",
            "English",
            () => handleItemPress("Language")
          )}
          {renderSeparator()}
          {renderListItem(
            <Globe size={20} color={colors.navy} />,
            "Country",
            "United Arab Emirates",
            () => handleItemPress("Country")
          )}
          {renderSeparator()}
          {renderListItem(
            <Ruler size={20} color={colors.navy} />,
            "Measurement system",
            "Imperial",
            () => handleItemPress("Measurement system")
          )}
          {renderSeparator()}
          {renderListItem(
            <Bell size={20} color={colors.navy} />,
            "Notifications",
            undefined,
            () => handleItemPress("Notifications")
          )}
        </View>

        {/* Tools Section */}
        <View className="mx-4 mb-6 bg-white rounded-xl shadow-sm overflow-hidden">
          {renderListItem(
            <Users size={20} color={colors.navy} />,
            "Find an agent",
            undefined,
            () => handleItemPress("Find an agent")
          )}
          {renderSeparator()}
          {renderListItem(
            <Building2 size={20} color={colors.navy} />,
            "Rent vs. Buy calculator",
            undefined,
            () => handleItemPress("Rent vs. Buy calculator")
          )}
          {renderSeparator()}
          {renderListItem(
            <TrendingUp size={20} color={colors.navy} />,
            "Home value estimator",
            undefined,
            () => handleItemPress("Home value estimator")
          )}
          {renderSeparator()}
          {renderListItem(
            <Search size={20} color={colors.navy} />,
            "Find developers",
            undefined,
            () => handleItemPress("Find developers")
          )}
        </View>

        {/* Support Section */}
        <View className="mx-4 mb-6 bg-white rounded-xl shadow-sm overflow-hidden">
          {renderListItem(
            <Info size={20} color={colors.navy} />,
            "About",
            undefined,
            () => handleItemPress("About")
          )}
          {renderSeparator()}
          {renderListItem(
            <MessageSquare size={20} color={colors.navy} />,
            "Rate us",
            undefined,
            () => handleItemPress("Rate us")
          )}
          {renderSeparator()}
          {renderListItem(
            <HelpCircle size={20} color={colors.navy} />,
            "Need help?",
            undefined,
            () => handleItemPress("Need help")
          )}
        </View>

        {/* Log Out / Sign Up Button */}
        <View className="mx-4 mt-4 mb-8">
          {isAuthenticated ? (
            <BrokerButton
              testID="logout-button"
              title="Log out"
              variant="action-primary"
              size="lg"
              onPress={handleLogout}
              accessibilityLabel="Log out"
              styleOverrides={{
                textColor: colors.red,
                backgroundColor: colors.white,
                borderColor: colors.cream,
              }}
            />
          ) : (
            <BrokerButton
              testID="signup-login-button"
              title="Sign up / Log In"
              variant="action-primary"
              size="lg"
              onPress={handleSignUpLogin}
              accessibilityLabel="Sign up or log in"
            />
          )}
        </View>
      </ScrollView>

      {/* Sign Up / Login Modal */}
      <SignUpLoginModal
        visible={isAuthModalVisible}
        onClose={() => setAuthModalVisible(false)}
      />
    </SafeAreaView>
  );
}
