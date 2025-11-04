import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  SafeAreaView,
  TextInput,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { ChevronLeft } from "lucide-react-native";
import { router } from "expo-router";
import { colors } from "@/src/theme/tokens";
import { useUserStore } from "@/src/stores/userStore";
import BrokerButton from "@/src/components/BrokerButton";

export default function PersonalInfoScreen() {
  const { user, updateProfile } = useUserStore();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [, setFocusedField] = useState<string | null>(null);

  // Split name into first and last name
  useEffect(() => {
    if (user?.name) {
      const nameParts = user.name.split(" ");
      setFirstName(nameParts[0] || "");
      setLastName(nameParts.slice(1).join(" ") || "");
    }
  }, [user?.name]);

  // Auto-save when fields change
  useEffect(() => {
    if (firstName.trim() || lastName.trim()) {
      const fullName = `${firstName.trim()} ${lastName.trim()}`.trim();
      if (fullName && fullName !== user?.name) {
        updateProfile({ name: fullName });
      }
    }
  }, [firstName, lastName]);

  const handleDeleteAccount = () => {
    Alert.alert(
      "Delete Account?",
      "You will lose all your saved alerts, saved properties, etc.",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            // Disabled for now
            Alert.alert(
              "Coming Soon",
              "Account deletion is not yet available."
            );
          },
        },
      ]
    );
  };

  const renderField = (
    label: string,
    value: string,
    onChangeText: (text: string) => void,
    editable: boolean = true,
    fieldName: string
  ) => (
    <View className="py-4 px-4" style={{ borderBottomWidth: 1, borderBottomColor: colors.palette.neutral[200] }}>
      <View className="flex-row items-center justify-between">
        <Text className="font-body text-base flex-shrink-0 w-24" style={{ color: colors.palette.neutral[950] }}>
          {label}
        </Text>
        {editable ? (
          <TextInput
            testID={`${fieldName}-input`}
            value={value}
            onChangeText={onChangeText}
            onFocus={() => setFocusedField(fieldName)}
            onBlur={() => setFocusedField(null)}
            placeholder={label}
            placeholderTextColor={colors.semantic.text.secondary}
            className="flex-1 text-right font-body text-base"
            style={{
              color: colors.palette.neutral[950],
            }}
            accessibilityLabel={`${label} input`}
          />
        ) : (
          <Text className="flex-1 text-right font-body text-base" style={{ color: colors.palette.neutral[950] }}>
            {value}
          </Text>
        )}
      </View>
    </View>
  );

  return (
    <SafeAreaView className="flex-1" style={{ backgroundColor: colors.palette.neutral[50] }}>
      <StatusBar style="dark" backgroundColor={colors.semantic.text.primary} />

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        {/* Header */}
        <View className="px-4 py-4 flex-row items-center justify-between" style={{ backgroundColor: colors.semantic.background.inverse }}>
          <BrokerButton
            testID="back-to-account-button"
            title="My Account"
            variant="action-secondary"
            size="lg"
            leftIcon={<ChevronLeft size={18} color={colors.semantic.interactive.default} />}
            onPress={() => router.back()}
            accessibilityLabel="Go back to My Account"
            styleOverrides={{
              paddingX: 0,
              paddingY: 0,
            }}
          />
          <Text className="font-body text-lg font-semibold" style={{ color: colors.palette.neutral[950] }}>
            Personal Info
          </Text>
          <View style={{ width: 120 }} />
        </View>

        <ScrollView
          className="flex-1"
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ paddingBottom: 40 }}
        >
          {/* Information Section */}
          <View className="mx-4 mt-6">
            <Text className="font-body text-sm uppercase mb-2 px-4" style={{ color: colors.semantic.text.secondary }}>
              INFORMATION
            </Text>
            <View className="rounded-xl overflow-hidden shadow-sm" style={{ backgroundColor: colors.semantic.background.inverse }}>
              {renderField("Name", firstName, setFirstName, true, "firstName")}
              {renderField("Surname", lastName, setLastName, true, "lastName")}
            </View>
          </View>

          {/* Contact Section */}
          <View className="mx-4 mt-6">
            <Text className="font-body text-sm uppercase mb-2 px-4" style={{ color: colors.semantic.text.secondary }}>
              CONTACT
            </Text>
            <View className="rounded-xl overflow-hidden shadow-sm" style={{ backgroundColor: colors.semantic.background.inverse }}>
              {renderField(
                "Email",
                user?.email || "",
                () => {},
                false,
                "email"
              )}
            </View>
          </View>

          {/* Delete Account Button */}
          <View className="mx-4 mt-8">
            <BrokerButton
              testID="delete-account-button"
              title="DELETE MY ACCOUNT"
              variant="action-secondary"
              size="lg"
              onPress={handleDeleteAccount}
              accessibilityLabel="Delete my account"
              styleOverrides={{
                textColor: colors.semantic.text.error,
                backgroundColor: colors.semantic.text.primary,
                borderColor: colors.palette.neutral[50],
              }}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
