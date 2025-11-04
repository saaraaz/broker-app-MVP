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
      className="flex-row items-center justify-between py-4 px-4"
      accessibilityRole="button"
      accessibilityLabel={label}
    >
      <View className="flex-row items-center flex-1">
        <View className="w-10 items-center">{icon}</View>
        <Text
          className="font-body text-base ml-2"
          style={{ color: colors.palette.neutral[950] }}
        >
          {label}
        </Text>
      </View>
      <View className="flex-row items-center">
        {value && (
          <Text
            className="font-body text-sm mr-2"
            style={{ color: colors.semantic.text.secondary }}
          >
            {value}
          </Text>
        )}
        <ChevronRight size={20} color={colors.semantic.text.secondary} />
      </View>
    </Pressable>
  );

  const renderSeparator = () => (
    <View
      className="h-px mx-4"
      style={{ backgroundColor: colors.palette.neutral[200] }}
    />
  );

  return (
    <SafeAreaView
      className="flex-1"
      style={{ backgroundColor: colors.palette.neutral[50] }}
    >
      <StatusBar style="dark" backgroundColor={colors.palette.neutral[50]} />

      {/* Header */}
      <View
        className="px-6 py-4"
        style={{ backgroundColor: colors.palette.neutral[50] }}
      >
        <Text
          className="font-display text-3xl font-semibold"
          style={{ color: colors.palette.neutral[950] }}
        >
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
            className="rounded-xl p-4 shadow-sm"
            style={{ backgroundColor: colors.semantic.background.inverse }}
            accessibilityRole="button"
            accessibilityLabel={
              isAuthenticated ? "View profile" : "Sign up or log in"
            }
          >
            <View className="flex-row items-center">
              {/* Avatar */}
              {isAuthenticated ? (
                <View
                  className="w-16 h-16 rounded-full items-center justify-center mr-4"
                  style={{
                    backgroundColor: colors.semantic.interactive.default,
                  }}
                >
                  <Text
                    className="font-display text-2xl font-semibold"
                    style={{ color: colors.semantic.text.primary }}
                  >
                    {user?.name.charAt(0) || "U"}
                  </Text>
                </View>
              ) : (
                <View
                  className="w-16 h-16 rounded-full items-center justify-center mr-4"
                  style={{ backgroundColor: colors.palette.neutral[200] }}
                >
                  <UserCircle
                    size={40}
                    color={colors.semantic.text.secondary}
                  />
                </View>
              )}

              {/* User Info */}
              <View className="flex-1">
                {isAuthenticated ? (
                  <>
                    <Text
                      className="font-body text-lg font-semibold"
                      style={{ color: colors.palette.neutral[950] }}
                    >
                      {user?.name || "User"}
                    </Text>
                    <Text
                      className="font-body text-sm mt-1"
                      style={{ color: colors.semantic.text.secondary }}
                    >
                      {user?.email || "email@example.com"}
                    </Text>
                  </>
                ) : (
                  <>
                    <Text
                      className="font-body text-lg font-semibold"
                      style={{ color: colors.palette.neutral[950] }}
                    >
                      Sign up / Log In
                    </Text>
                    <Text
                      className="font-body text-sm mt-1"
                      style={{ color: colors.semantic.text.secondary }}
                    >
                      Save searches, sync saved{"\n"}properties, and more.
                    </Text>
                  </>
                )}
              </View>

              {/* Chevron */}
              <ChevronRight size={24} color={colors.semantic.text.secondary} />
            </View>
          </Pressable>
        </View>

        {/* Settings Section */}
        <View
          className="mx-4 mb-6 rounded-xl shadow-sm overflow-hidden"
          style={{ backgroundColor: colors.semantic.background.inverse }}
        >
          {renderListItem(
            <Languages size={20} color={colors.palette.neutral[950]} />,
            "Language",
            "English",
            () => handleItemPress("Language")
          )}
          {renderSeparator()}
          {renderListItem(
            <Globe size={20} color={colors.palette.neutral[950]} />,
            "Country",
            "United Arab Emirates",
            () => handleItemPress("Country")
          )}
          {renderSeparator()}
          {renderListItem(
            <Ruler size={20} color={colors.palette.neutral[950]} />,
            "Measurement system",
            "Imperial",
            () => handleItemPress("Measurement system")
          )}
          {renderSeparator()}
          {renderListItem(
            <Bell size={20} color={colors.palette.neutral[950]} />,
            "Notifications",
            undefined,
            () => handleItemPress("Notifications")
          )}
        </View>

        {/* Tools Section */}
        <View
          className="mx-4 mb-6 rounded-xl shadow-sm overflow-hidden"
          style={{ backgroundColor: colors.semantic.background.inverse }}
        >
          {renderListItem(
            <Users size={20} color={colors.palette.neutral[950]} />,
            "Find an agent",
            undefined,
            () => handleItemPress("Find an agent")
          )}
          {renderSeparator()}
          {renderListItem(
            <Building2 size={20} color={colors.palette.neutral[950]} />,
            "Rent vs. Buy calculator",
            undefined,
            () => handleItemPress("Rent vs. Buy calculator")
          )}
          {renderSeparator()}
          {renderListItem(
            <TrendingUp size={20} color={colors.palette.neutral[950]} />,
            "Home value estimator",
            undefined,
            () => handleItemPress("Home value estimator")
          )}
          {renderSeparator()}
          {renderListItem(
            <Search size={20} color={colors.palette.neutral[950]} />,
            "Find developers",
            undefined,
            () => handleItemPress("Find developers")
          )}
        </View>

        {/* Support Section */}
        <View
          className="mx-4 mb-6 rounded-xl shadow-sm overflow-hidden"
          style={{ backgroundColor: colors.semantic.background.inverse }}
        >
          {renderListItem(
            <Info size={20} color={colors.palette.neutral[950]} />,
            "About",
            undefined,
            () => handleItemPress("About")
          )}
          {renderSeparator()}
          {renderListItem(
            <MessageSquare size={20} color={colors.palette.neutral[950]} />,
            "Rate us",
            undefined,
            () => handleItemPress("Rate us")
          )}
          {renderSeparator()}
          {renderListItem(
            <HelpCircle size={20} color={colors.palette.neutral[950]} />,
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
                textColor: colors.semantic.text.error,
                backgroundColor: colors.semantic.text.primary,
                borderColor: colors.palette.neutral[50],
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
