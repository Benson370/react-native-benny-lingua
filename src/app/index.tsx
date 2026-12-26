import { useAuth, useClerk } from "@clerk/expo";
import { Link, Redirect } from "expo-router";
import { Pressable, Text, View } from "react-native";

export default function Index() {
  const { isLoaded, isSignedIn } = useAuth();
  const { signOut } = useClerk();

  if (!isLoaded) {
    return null;
  }

  if (!isSignedIn) {
    return <Redirect href="/onboarding" />;
  }

  return (
    <View className="flex-1 items-center justify-center gap-6 bg-background px-6">
      <Text className="type-h1 text-lingua-purple">Benny Lingua</Text>
      <Link href="/onboarding" asChild>
        <Pressable className="rounded-2xl bg-lingua-purple px-6 py-4">
          <Text className="font-poppins-semibold text-base text-white">
            Open onboarding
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


