import { useAuth } from "@clerk/expo";
import { Link, Redirect } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Image, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { images } from "@/constants/images";

export default function Onboarding() {
  const { isLoaded, isSignedIn } = useAuth();

  if (!isLoaded) {
    return null;
  }

  if (isSignedIn) {
    return <Redirect href="/" />;
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#ffffff" }}>
      <StatusBar style="dark" />
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="flex-1 justify-between px-7 pb-6 pt-3">
          <View className="items-center">
            <View className="flex-row items-center gap-2">
              <Image
                source={images.mascotLogo}
                className="h-14 w-14"
                resizeMode="contain"
                accessibilityLabel="Benny the fox mascot"
              />
              <Text className="font-poppins-bold text-[25px] text-ink">
                lingua
              </Text>
            </View>
          </View>

          <View className="ml-2 mt-12">
            <Text className="font-poppins-semibold text-[34px] leading-[42px] text-ink">
              Your AI language{"\n"}
              <Text className="text-lingua-purple">teacher</Text>.
            </Text>
            <Text className="mt-4 max-w-[340px] font-poppins-regular text-[16px] leading-[27px] text-ink-muted">
              Real conversations, personalized lessons, anytime, anywhere.
            </Text>
          </View>

          <View className="relative min-h-[300px] flex-1 items-center justify-center">
            <View className="absolute left-[4%] top-[8%] z-10 rotate-[-8deg] rounded-[24px] bg-[#EEF6FF] px-5 py-3">
              <Text className="font-poppins-medium text-[18px] text-ink">
                Hello!
              </Text>
              <View className="absolute -bottom-2 left-8 h-4 w-4 rotate-45 bg-[#EEF6FF]" />
            </View>

            <View className="absolute right-[2%] top-[5%] z-10 rotate-[8deg] rounded-[24px] bg-[#F6F5FF] px-5 py-3">
              <Text className="font-poppins-semibold text-[18px] text-[#3B20D8]">
                ¡Hola!
              </Text>
              <View className="absolute -bottom-2 left-7 h-4 w-4 rotate-45 bg-[#F6F5FF]" />
            </View>

            <View className="absolute right-[1%] top-[22%] z-10 rotate-[9deg] rounded-[24px] bg-[#FFF4EF] px-5 py-3">
              <Text className="font-poppins-medium text-[18px] text-[#E74F38]">
                你好!
              </Text>
              <View className="absolute -bottom-2 left-8 h-4 w-4 rotate-45 bg-[#FFF4EF]" />
            </View>

            <Image
              source={images.mascotWelcome}
              className="h-full w-full"
              resizeMode="contain"
              accessibilityLabel="Benny the fox waving with a backpack"
            />
          </View>

          <Link href="/sign-up" asChild>
            <Pressable className="relative h-[76px] items-center justify-center rounded-[24px] bg-lingua-deep-purple">
              <Text className="font-poppins-semibold text-[20px] text-white">
                Get Started
              </Text>
              <Text className="absolute right-7 font-poppins-regular text-[32px] leading-[36px] text-white">
                ›
              </Text>
            </Pressable>
          </Link>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}