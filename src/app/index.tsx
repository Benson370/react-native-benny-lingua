import { useAuth, useClerk } from "@clerk/expo";
import { Link, Redirect, useLocalSearchParams } from "expo-router";
import { Pressable, Text, View } from "react-native";

export default function Index() {
  const { isLoaded, isSignedIn } = useAuth();
  const { signOut } = useClerk();
  const { selectedLanguage } = useLocalSearchParams<{
    selectedLanguage?: string;
  }>();

  if (!isLoaded) {
    return null;
  }

  if (!isSignedIn) {
    return <Redirect href="/onboarding" />;
  }

  return (
    <View className="flex-1 items-center justify-center gap-6 bg-background px-6">
      <Text className="type-h1 text-lingua-purple">Benny Lingua</Text>
      {typeof selectedLanguage === "string" && (
        <Text className="type-body-medium text-ink-muted">
          You’re ready to learn {selectedLanguage}!
        </Text>
      )}
      <Link href="/language-selection" asChild>
        <Pressable className="rounded-2xl bg-lingua-purple px-6 py-4 active:opacity-80">
          <Text className="font-poppins-semibold text-base text-white">
            Choose a language
          </Text>
        </Pressable>
      </Link>
      <Pressable
        accessibilityRole="button"
        className="rounded-2xl border border-lingua-purple px-6 py-4"
        onPress={() => void signOut()}
      >
        <Text className="font-poppins-semibold text-base text-lingua-purple">
          Sign out
        </Text>
      </Pressable>
    </View>
  );
}


