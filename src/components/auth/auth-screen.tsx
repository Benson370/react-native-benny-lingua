import { useAuth, useSignIn, useSignUp, useSSO } from "@clerk/expo";
import { Redirect, router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRef, useState, type ComponentRef } from "react";
import { images } from "@/constants/images";
import { VerificationModal } from "@/components/auth/verification-modal";

type AuthMode = "sign-up" | "sign-in";

type AuthScreenProps = {
  mode: AuthMode;
};

const socialProviders = [
  { label: "Google", strategy: "oauth_google", enabled: true },
  { label: "Facebook", strategy: "oauth_facebook", enabled: false },
  { label: "Apple", strategy: "oauth_apple", enabled: true },
] as const;

export function AuthScreen({ mode }: AuthScreenProps) {
  const { isLoaded, isSignedIn } = useAuth();
  const { signIn, fetchStatus: signInFetchStatus } = useSignIn();
  const { signUp, fetchStatus: signUpFetchStatus } = useSignUp();
  const { startSSOFlow } = useSSO();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [verificationVisible, setVerificationVisible] = useState(false);
  const [verificationFlow, setVerificationFlow] = useState<"sign-up" | "sign-in">("sign-up");
  const [authError, setAuthError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const passwordInputRef = useRef<ComponentRef<typeof TextInput>>(null);
  const isSignUp = mode === "sign-up";
  const isBusy =
    isSubmitting ||
    signInFetchStatus === "fetching" ||
    signUpFetchStatus === "fetching";

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
      return;
    }

    router.replace("/onboarding");
  };

  const handleModeSwitch = () => {
    router.replace(isSignUp ? "/sign-in" : "/sign-up");
  };

  const handleSubmit = async () => {
    const emailAddress = email.trim();

    setAuthError("");
    if (!emailAddress || !password) {
      setAuthError("Enter your email and password to continue.");
      return;
    }

    setIsSubmitting(true);
    try {
      if (isSignUp) {
        const { error } = await signUp.password({ emailAddress, password });
        if (error) {
          setAuthError(error.message);
          return;
        }

        if (signUp.status === "complete") {
          const { error: finalizeError } = await signUp.finalize();
          if (finalizeError) {
            setAuthError(finalizeError.message);
            return;
          }

          router.replace("/");
          return;
        }

        const { error: sendError } = await signUp.verifications.sendEmailCode();
        if (sendError) {
          setAuthError(sendError.message);
          return;
        }

        setVerificationFlow("sign-up");
        setVerificationVisible(true);
      } else {
        const { error } = await signIn.password({ emailAddress, password });
        if (error) {
          setAuthError(error.message);
          return;
        }

        if (signIn.status === "complete") {
          const { error: finalizeError } = await signIn.finalize();
          if (finalizeError) {
            setAuthError(finalizeError.message);
            return;
          }

          router.replace("/");
          return;
        }

        const needsEmailCode =
          signIn.status === "needs_second_factor" ||
          signIn.status === "needs_client_trust";
        const hasEmailCode = signIn.supportedSecondFactors.some(
          (factor) => factor.strategy === "email_code",
        );

        if (needsEmailCode && hasEmailCode) {
          const { error: sendError } = await signIn.mfa.sendEmailCode();
          if (sendError) {
            setAuthError(sendError.message);
            return;
          }

          setVerificationFlow("sign-in");
          setVerificationVisible(true);
          return;
        }

        setAuthError("This account needs an additional sign-in step that is not available here.");
      }
    } catch (error) {
      setAuthError(getErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleVerify = async (code: string) => {
    setAuthError("");
    setIsSubmitting(true);
    try {
      if (verificationFlow === "sign-up") {
        const { error } = await signUp.verifications.verifyEmailCode({ code });
        if (error) {
          setAuthError(error.message);
          return;
        }

        if (signUp.status !== "complete") {
          setAuthError("More information is required to complete your account.");
          return;
        }

        const { error: finalizeError } = await signUp.finalize();
        if (finalizeError) {
          setAuthError(finalizeError.message);
          return;
        }
      } else {
        const { error } = await signIn.mfa.verifyEmailCode({ code });
        if (error) {
          setAuthError(error.message);
          return;
        }

        if (signIn.status !== "complete") {
          setAuthError("The verification step could not be completed. Please try again.");
          return;
        }

        const { error: finalizeError } = await signIn.finalize();
        if (finalizeError) {
          setAuthError(finalizeError.message);
          return;
        }
      }

      setVerificationVisible(false);
      router.replace("/");
    } catch (error) {
      setAuthError(getErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSocialSignIn = async (strategy: (typeof socialProviders)[number]["strategy"]) => {
    setAuthError("");
    setIsSubmitting(true);
    try {
      const { createdSessionId, setActive, signIn: pendingSignIn, signUp: pendingSignUp } =
        await startSSOFlow({ strategy });

      if (createdSessionId) {
        if (!setActive) {
          setAuthError("Could not activate your Clerk session. Please try again.");
          return;
        }

        await setActive({ session: createdSessionId });
        router.replace("/");
      } else if (pendingSignUp?.status === "missing_requirements") {
        setAuthError("More information is required to complete your account.");
      } else if (
        pendingSignIn?.status === "needs_second_factor" ||
        pendingSignIn?.status === "needs_client_trust"
      ) {
        setAuthError("This account needs an additional sign-in verification step.");
      }
    } catch (error) {
      setAuthError(getErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isLoaded) {
    return null;
  }

  if (isSignedIn) {
    return <Redirect href="/" />;
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#ffffff" }}>
      <StatusBar style="dark" />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          className="flex-1"
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View className="flex-1 justify-between px-8 pb-6 pt-2">
            <View>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Go back"
                className="h-10 w-10 items-start justify-center"
                onPress={handleBack}
              >
                <Text className="font-poppins-regular text-[36px] leading-[38px] text-ink">
                  ‹
                </Text>
              </Pressable>

              <View className="mt-5">
                <Text className="font-poppins-semibold text-[28px] leading-[36px] text-ink">
                  {isSignUp ? "Create your account" : "Welcome back!"}
                </Text>
                <Text className="mt-2 font-poppins-regular text-[16px] leading-[24px] text-ink-muted">
                  {isSignUp
                    ? "Start your language journey today ✨"
                    : "Continue your language journey ✨"}
                </Text>
              </View>

              <View className="mt-4 h-[170px] items-center justify-center">
                <Image
                  source={images.mascotAuth}
                  className="h-full w-full"
                  resizeMode="contain"
                  accessibilityLabel="Benny the fox waving"
                />
              </View>

              <View className="-mt-1 gap-3">
                <View className="h-[74px] justify-center rounded-[19px] border border-[#e8eaf0] bg-white px-5">
                  {!email && (
                    <Text className="font-poppins-regular text-[13px] leading-[19px] text-[#737d92]">
                      Email
                    </Text>
                  )}
                  <TextInput
                    accessibilityLabel="Email address"
                    autoCapitalize="none"
                    autoComplete="email"
                    autoCorrect={false}
                    className={`p-0 font-poppins-medium text-[16px] leading-[22px] text-ink ${email ? "" : "mt-1"}`}
                    keyboardType="email-address"
                    onChangeText={setEmail}
                    onSubmitEditing={() => passwordInputRef.current?.focus()}
                    placeholder="Enter your email"
                    placeholderTextColor="#8a94a9"
                    returnKeyType="go"
                    textContentType="emailAddress"
                    value={email}
                  />
                </View>

                <View className="h-[74px] flex-row items-center rounded-[19px] border border-[#e8eaf0] bg-white px-5">
                  <View className="flex-1 justify-center">
                    {!password && (
                      <Text className="font-poppins-regular text-[13px] leading-[19px] text-[#737d92]">
                        Password
                      </Text>
                    )}
                    <TextInput
                      ref={passwordInputRef}
                      accessibilityLabel="Password"
                      autoCapitalize="none"
                      autoComplete={isSignUp ? "new-password" : "current-password"}
                      className={`p-0 font-poppins-medium text-[16px] leading-[22px] text-ink ${password ? "" : "mt-1"}`}
                      onChangeText={setPassword}
                      onSubmitEditing={() => void handleSubmit()}
                      placeholder="Enter your password"
                      placeholderTextColor="#8a94a9"
                      returnKeyType="go"
                      secureTextEntry={!passwordVisible}
                      textContentType={isSignUp ? "newPassword" : "password"}
                      value={password}
                    />
                  </View>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={passwordVisible ? "Hide password" : "Show password"}
                    accessibilityState={{ checked: passwordVisible }}
                    className="ml-3 h-10 w-10 items-center justify-center"
                    onPress={() => setPasswordVisible(!passwordVisible)}
                  >
                    <PasswordVisibilityIcon visible={passwordVisible} />
                  </Pressable>
                </View>

                <Pressable
                  accessibilityRole="button"
                  className="h-[60px] items-center justify-center rounded-[17px] bg-lingua-deep-purple"
                  disabled={isBusy}
                  onPress={() => void handleSubmit()}
                >
                  <Text className="font-poppins-semibold text-[18px] text-white">
                    {isSignUp ? "Sign Up" : "Sign In"}
                  </Text>
                </Pressable>
              </View>

              {authError && !verificationVisible && (
                <Text className="mt-2 font-poppins-regular text-[13px] leading-[19px] text-[#c62828]">
                  {authError}
                </Text>
              )}

              <View className="my-5 flex-row items-center gap-4">
                <View className="h-px flex-1 bg-[#e7e9ef]" />
                <Text className="font-poppins-regular text-[14px] text-ink-muted">
                  or continue with
                </Text>
                <View className="h-px flex-1 bg-[#e7e9ef]" />
              </View>

              <View className="gap-2.5">
                {socialProviders.map((provider) => (
                  <Pressable
                    key={provider.label}
                    accessibilityRole="button"
                    accessibilityLabel={`Continue with ${provider.label}`}
                    accessibilityHint={
                      provider.enabled
                        ? undefined
                        : `${provider.label} sign-in is not enabled for this Clerk application.`
                    }
                    accessibilityState={{ disabled: !provider.enabled || isBusy }}
                    className="h-[54px] flex-row items-center justify-center rounded-[17px] border border-[#eef0f4] bg-white"
                    disabled={!provider.enabled || isBusy}
                    onPress={() => void handleSocialSignIn(provider.strategy)}
                  >
                    <View className="absolute left-10 items-center justify-center">
                      <SocialMark provider={provider.label} />
                    </View>
                    <Text className="font-poppins-medium text-[16px] text-ink">
                      Continue with {provider.label}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>

            <View className="mt-7 flex-row items-center justify-center">
              <Text className="font-poppins-regular text-[14px] text-ink-muted">
                {isSignUp
                  ? "Already have an account? "
                  : "Don't have an account? "}
              </Text>
              <Pressable
                accessibilityRole="link"
                onPress={handleModeSwitch}
              >
                <Text className="font-poppins-medium text-[15px] text-lingua-purple">
                  {isSignUp ? "Log in" : "Sign up"}
                </Text>
              </Pressable>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <VerificationModal
        email={email}
        errorMessage={verificationVisible ? authError : ""}
        isVerifying={isBusy}
        onClose={() => setVerificationVisible(false)}
        onVerify={(code) => void handleVerify(code)}
        visible={verificationVisible}
      />
      <View nativeID="clerk-captcha" />
    </SafeAreaView>
  );
}

type PasswordVisibilityIconProps = {
  visible: boolean;
};

function PasswordVisibilityIcon({ visible }: PasswordVisibilityIconProps) {
  return (
    <View className="h-[18px] w-6 items-center justify-center rounded-full border-[1.5px] border-[#68728a]">
      <View className="h-[7px] w-[7px] rounded-full bg-[#68728a]" />
      {!visible && (
        <View className="absolute h-[1.5px] w-[29px] rotate-[-45deg] rounded-full bg-[#68728a]" />
      )}
    </View>
  );
}

type SocialMarkProps = {
  provider: (typeof socialProviders)[number]["label"];
};

function SocialMark({ provider }: SocialMarkProps) {
  if (provider === "Apple") {
    return (
      <View className="relative h-7 w-7 items-center justify-center">
        <View className="h-[21px] w-[19px] rounded-[11px] bg-ink" />
        <View className="absolute right-[2px] top-[8px] h-[8px] w-[8px] rounded-full bg-white" />
        <View className="absolute right-[8px] top-[1px] h-[6px] w-[4px] rotate-[35deg] rounded-full bg-ink" />
      </View>
    );
  }

  return (
    <Text
      className={`font-poppins-bold ${provider === "Google" ? "text-[21px] text-[#4285f4]" : "text-[26px] text-[#1877f2]"}`}
    >
      {provider === "Google" ? "G" : "f"}
    </Text>
  );
}

function getErrorMessage(error: unknown) {
  if (error instanceof Error) {
    return error.message;
  }

  if (
    typeof error === "object" &&
    error !== null &&
    "message" in error &&
    typeof error.message === "string"
  ) {
    return error.message;
  }

  return "Something went wrong. Please try again.";
}