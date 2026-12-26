import { Image } from "expo-image";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useMemo, useState } from "react";
import {
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { images } from "@/constants/images";
import { languages } from "@/data/languages";
import { useLanguageStore } from "@/store/language-store";

export default function LanguageSelection() {
  const currentLanguage = useLanguageStore((state) => state.selectedLanguage);
  const setSelectedLanguage = useLanguageStore(
    (state) => state.setSelectedLanguage,
  );
  const [search, setSearch] = useState("");
  const [selectedCode, setSelectedCode] = useState(
    currentLanguage?.code ?? languages[0]?.code ?? "",
  );

  const filteredLanguages = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();

    return languages.filter(
      (language) =>
        language.name.toLocaleLowerCase().includes(query) ||
        language.nativeName.toLocaleLowerCase().includes(query),
    );
  }, [search]);

  const selectedLanguage = languages.find(
    (language) => language.code === selectedCode,
  );

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
      return;
    }

    router.replace("/");
  };

  const handleConfirm = () => {
    if (!selectedLanguage) {
      return;
    }

    setSelectedLanguage(selectedLanguage);
    router.replace("/");
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#ffffff" }}>
      <StatusBar style="dark" />
      <ScrollView
        className="flex-1"
        contentContainerStyle={{
          flexGrow: 1,
          paddingHorizontal: 24,
          paddingTop: 8,
        }}
        showsVerticalScrollIndicator={false}
      >
        <View className="relative h-12 flex-row items-center justify-center">
          <Pressable
            accessibilityLabel="Go back"
            accessibilityRole="button"
            className="absolute left-0 h-11 w-11 items-start justify-center active:opacity-60"
            hitSlop={8}
            onPress={handleBack}
          >
            <Text className="font-poppins-medium text-[34px] leading-[38px] text-ink">
              ‹
            </Text>
          </Pressable>
          <Text className="font-poppins-semibold text-[20px] text-ink">
            Choose a language
          </Text>
        </View>

        <View className="mt-6 h-14 flex-row items-center gap-3 rounded-full border border-[#ececf1] bg-[#fafafd] px-4">
          <View className="relative h-5 w-5">
            <View className="h-[15px] w-[15px] rounded-full border-2 border-ink-muted" />
            <View className="absolute bottom-0 right-0 h-[2px] w-[7px] rotate-45 rounded-full bg-ink-muted" />
          </View>
          <TextInput
            accessibilityLabel="Search languages"
            autoCapitalize="none"
            className="h-full flex-1 font-poppins-regular text-[15px] text-ink placeholder:text-ink-muted"
            onChangeText={setSearch}
            placeholder="Search languages"
            placeholderTextColor="#6b7280"
            returnKeyType="search"
            value={search}
          />
        </View>

        <Text className="mt-7 font-poppins-semibold text-[17px] text-ink">
          Popular
        </Text>

        <View className="mt-4 gap-0.5">
          {filteredLanguages.map((language) => {
            const isSelected = language.code === selectedCode;

            return (
              <Pressable
                key={language.code}
                accessibilityLabel={`${language.name}: ${language.learnerCount} learners`}
                accessibilityRole="radio"
                accessibilityState={{ checked: isSelected, selected: isSelected }}
                className={`min-h-[80px] flex-row items-center gap-4 rounded-[22px] border-2 px-3 py-2 active:opacity-80 ${
                  isSelected
                    ? "border-lingua-purple bg-[#f8f6ff]"
                    : "border-[#f2f3f6] bg-white"
                }`}
                onPress={() => setSelectedCode(language.code)}
              >
                <View className="h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f2f3f6]">
                  <Text
                    accessibilityLabel={`${language.name} flag`}
                    className="text-[26px] leading-[32px]"
                  >
                    {language.flagEmoji}
                  </Text>
                </View>
                <View className="min-w-0 flex-1">
                  <Text className="font-poppins-medium text-[16px] text-ink">
                    {language.name}
                  </Text>
                  <Text className="mt-1 font-poppins-regular text-[13px] leading-5 text-ink-muted">
                    {language.learnerCount} learners
                  </Text>
                </View>
                {isSelected ? (
                  <View className="h-6 w-6 items-center justify-center rounded-full bg-lingua-purple">
                    <Text className="font-poppins-semibold text-[16px] leading-5 text-white">
                      ✓
                    </Text>
                  </View>
                ) : (
                  <Text className="font-poppins-regular text-[30px] leading-[34px] text-ink-muted">
                    ›
                  </Text>
                )}
              </Pressable>
            );
          })}

          {filteredLanguages.length === 0 && (
            <Text className="py-8 text-center font-poppins-regular text-[14px] text-ink-muted">
              No languages found. Try another search.
            </Text>
          )}
        </View>
      </ScrollView>

      <View className="gap-3 px-6 pb-2">
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ disabled: !selectedLanguage }}
          className="h-[60px] items-center justify-center rounded-[17px] bg-lingua-deep-purple active:opacity-80 disabled:opacity-50"
          disabled={!selectedLanguage}
          onPress={handleConfirm}
        >
          <Text className="font-poppins-semibold text-[18px] text-white">
            Continue
          </Text>
        </Pressable>

        <Image
          accessibilityLabel="The earth surrounded by famous landmarks"
          className="h-[160px] w-full"
          contentFit="contain"
          source={images.earth}
        />
      </View>
    </SafeAreaView>
  );
}