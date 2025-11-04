import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { Bell, Heart, Clock } from "lucide-react-native";
import { colors } from "@/src/theme/tokens";
import ModalLayout from "@/src/components/ModalLayout";
import BrokerButton from "@/src/components/BrokerButton";
import { useUserStore } from "@/src/stores/userStore";

interface SignUpLoginModalProps {
  visible: boolean;
  onClose: () => void;
}

export default function SignUpLoginModal({
  visible,
  onClose,
}: SignUpLoginModalProps) {
  const [email, setEmail] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const { setUser } = useUserStore();

  const handleContinue = () => {
    if (email.trim().length === 0) {
      Alert.alert("Error", "Please enter your email address.");
      return;
    }

    // Simple email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Alert.alert("Error", "Please enter a valid email address.");
      return;
    }

    // TODO: Implement actual authentication
    // For now, just set a dummy user
    setUser({
      id: "user-" + Date.now(),
      name: email.split("@")[0],
      email: email,
    });

    Alert.alert("Success", "You have been logged in successfully!");
    setEmail("");
    onClose();
  };

  const handleSocialLogin = (provider: string) => {
    Alert.alert(
      "Coming Soon",
      `${provider} authentication is not yet implemented.`
    );
  };

  return (
    <ModalLayout
      testID="signup-login-modal"
      visible={visible}
      onClose={onClose}
      title="Sign up or log in"
      positioning="bottom-sheet"
      showHeader={true}
      showFooter={false}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ paddingBottom: 40 }}
        >
          {/* Benefits Section */}
          <View className="px-6 py-6">
            <View className="flex-row items-center mb-4">
              <Bell size={20} color={colors.palette.neutral[950]} />
              <Text className="font-body text-base ml-3" style={{ color: colors.palette.neutral[950] }}>
                Never miss a new property
              </Text>
            </View>
            <View className="flex-row items-center mb-4">
              <Heart size={20} color={colors.palette.neutral[950]} />
              <Text className="font-body text-base ml-3" style={{ color: colors.palette.neutral[950] }}>
                Manage your saved properties
              </Text>
            </View>
            <View className="flex-row items-center mb-6">
              <Clock size={20} color={colors.palette.neutral[950]} />
              <Text className="font-body text-base ml-3" style={{ color: colors.palette.neutral[950] }}>
                Follow up on your properties
              </Text>
            </View>

            {/* Email Input */}
            <View className="mb-6">
              <TextInput
                testID="email-input"
                value={email}
                onChangeText={setEmail}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                placeholder="Email"
                placeholderTextColor={colors.semantic.text.secondary}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                className="rounded-lg px-4 py-4 font-body text-base"
                style={{ backgroundColor: colors.semantic.background.inverse }}
                style={{
                  borderWidth: 1,
                  borderColor: isFocused ? colors.semantic.border.focused : colors.palette.neutral[300],
                  color: colors.palette.neutral[950],
                }}
                accessibilityLabel="Email input"
              />
            </View>

            {/* Continue Button */}
            <BrokerButton
              testID="continue-email-button"
              title="Continue"
              variant="action-primary"
              size="lg"
              onPress={handleContinue}
              disabled={email.trim().length === 0}
              accessibilityLabel="Continue with email"
            />

            {/* Divider */}
            <View className="flex-row items-center my-6">
              <View className="flex-1 h-px" style={{ backgroundColor: colors.palette.neutral[300] }} />
              <Text className="font-body text-sm mx-4" style={{ color: colors.semantic.text.secondary }}>or</Text>
              <View className="flex-1 h-px" style={{ backgroundColor: colors.palette.neutral[300] }} />
            </View>

            {/* Social Login Buttons */}
            <View className="gap-3">
              <BrokerButton
                testID="continue-google-button"
                title="Continue with Google"
                variant="action-secondary"
                size="lg"
                onPress={() => handleSocialLogin("Google")}
                accessibilityLabel="Continue with Google"
              />

              <BrokerButton
                testID="continue-apple-button"
                title="Continue with Apple"
                variant="action-secondary"
                size="lg"
                onPress={() => handleSocialLogin("Apple")}
                accessibilityLabel="Continue with Apple"
              />

              <BrokerButton
                testID="continue-facebook-button"
                title="Continue with Facebook"
                variant="action-secondary"
                size="lg"
                onPress={() => handleSocialLogin("Facebook")}
                accessibilityLabel="Continue with Facebook"
              />
            </View>

            {/* Terms */}
            <Text className="font-body text-xs text-center mt-6 leading-relaxed" style={{ color: colors.semantic.text.secondary }}>
              By continuing, you have read and agree to our{" "}
              <Text style={{ color: colors.palette.neutral[950] }}>Terms of Use</Text> and{" "}
              <Text style={{ color: colors.palette.neutral[950] }}>Privacy Policy</Text>
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </ModalLayout>
  );
}
