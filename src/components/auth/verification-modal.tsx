import { useRef, useState, type ComponentRef } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";

type VerificationModalProps = {
  email: string;
  errorMessage: string;
  isVerifying: boolean;
  onClose: () => void;
  onVerify: (code: string) => void;
  visible: boolean;
};

export function VerificationModal({
  email,
  errorMessage,
  isVerifying,
  onClose,
  onVerify,
  visible,
}: VerificationModalProps) {
  const [code, setCode] = useState("");
  const inputRef = useRef<ComponentRef<typeof TextInput>>(null);

  const handleCodeChange = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 6);
    setCode(digits);

    if (digits.length === 6 && !isVerifying) {
      onVerify(digits);
    }
  };

  return (
    <Modal
      animationType="fade"
      onRequestClose={onClose}
      onShow={() => inputRef.current?.focus()}
      statusBarTranslucent
      transparent
      visible={visible}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <View className="flex-1 items-center justify-center px-6 py-6">
          <Pressable
            accessibilityLabel="Close verification"
            className="absolute inset-0 bg-black/45"
            onPress={onClose}
          />
          <View className="w-full max-w-[360px] rounded-[28px] bg-white p-6">
            <View className="flex-row items-start justify-between">
              <View className="flex-1 pr-3">
                <Text className="font-poppins-semibold text-[23px] leading-[30px] text-ink">
                  Verify your email
                </Text>
              </View>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Close verification"
                className="h-9 w-9 items-center justify-center rounded-full bg-[#f4f4f8]"
                onPress={onClose}
              >
                <Text className="font-poppins-medium text-[22px] leading-[26px] text-ink-muted">
                  ×
                </Text>
              </Pressable>
            </View>
            <Text className="mt-2 font-poppins-regular text-[14px] leading-[22px] text-ink-muted">
              We’ve sent a verification email to {email || "your email address"}.
              Enter the 6-digit code to continue.
            </Text>

            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Enter 6-digit verification code"
              className="relative mt-6 flex-row gap-2"
              onPress={() => inputRef.current?.focus()}
            >
              {Array.from({ length: 6 }, (_, index) => (
                <View
                  key={index}
                  className={`h-[50px] flex-1 items-center justify-center rounded-[13px] border ${index === code.length ? "border-lingua-purple" : "border-[#e8eaf0]"} bg-white`}
                >
                  <Text className="font-poppins-semibold text-[19px] text-ink">
                    {code[index] ?? ""}
                  </Text>
                </View>
              ))}
              <TextInput
                ref={inputRef}
                accessibilityLabel="Verification code"
                autoComplete="one-time-code"
                autoFocus
                caretHidden
                className="absolute inset-0 h-full w-full opacity-0"
                editable={!isVerifying}
                keyboardType="number-pad"
                maxLength={6}
                onChangeText={handleCodeChange}
                selectionColor="transparent"
                textContentType="oneTimeCode"
                value={code}
              />
            </Pressable>

            <Text
              accessibilityRole={errorMessage ? "alert" : undefined}
              className={`mt-4 text-center font-poppins-regular text-[12px] leading-[18px] ${errorMessage ? "text-[#c62828]" : "text-ink-muted"}`}
            >
              {errorMessage || "The code will be verified automatically."}
            </Text>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}