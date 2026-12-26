import { useUser } from "@clerk/expo";
import { Image } from "expo-image";
import { router } from "expo-router";
import { SymbolView } from "expo-symbols";
import { Pressable, ScrollView, Text, View } from "react-native";
import { images } from "@/constants/images";
import { languages } from "@/data/languages";
import { createTodayPlan, homeProgress } from "@/data/home";
import { lessons } from "@/data/lessons";
import { units } from "@/data/units";
import { useLanguageStore } from "@/store/language-store";

const PLAN_ICONS = {
  lesson: {
    name: { ios: "book.closed.fill", android: "menu_book", web: "menu_book" },
    tile: "bg-lingua-purple",
  },
  conversation: {
    name: {
      ios: "headphones",
      android: "headphones",
      web: "headphones",
    },
    tile: "bg-lingua-purple",
  },
  vocabulary: {
    name: {
      ios: "bubble.left.and.bubble.right.fill",
      android: "forum",
      web: "forum",
    },
    tile: "bg-[#f16f68]",
  },
} as const;

export default function HomeTab() {
  const { user } = useUser();
  const selectedLanguage = useLanguageStore((state) => state.selectedLanguage);
  const language = selectedLanguage ?? languages[0];
  const languageLessons = lessons
    .filter((lesson) => lesson.languageCode === language.code)
    .sort((first, second) => first.order - second.order);
  const currentLesson = languageLessons[0];
  const currentUnit = currentLesson
    ? units.find((unit) => unit.id === currentLesson.unitId)
    : undefined;
  const todayPlan = currentLesson ? createTodayPlan(currentLesson) : [];
  const displayName =
    user?.firstName ||
    user?.username ||
    user?.fullName?.split(/\s+/)[0] ||
    user?.primaryEmailAddress?.emailAddress.split("@")[0] ||
    "there";
  const progress = Math.min(
    (homeProgress.xpToday / homeProgress.dailyGoalXp) * 100,
    100,
  );

  return (
    <ScrollView
      className="flex-1 bg-white"
      contentContainerStyle={{
        gap: 20,
        paddingHorizontal: 24,
        paddingTop: 8,
        paddingBottom: 20,
      }}
      contentInsetAdjustmentBehavior="automatic"
      showsVerticalScrollIndicator={false}
    >
      <View className="h-12 flex-row items-center justify-between">
        <View className="min-w-0 flex-1 flex-row items-center gap-3">
          <View className="h-9 w-9 items-center justify-center rounded-full bg-[#fff3df]">
            <Text className="text-[22px] leading-7">{language.flagEmoji}</Text>
          </View>
          <Text
            className="font-poppins-semibold text-[16px] leading-6 text-ink"
            numberOfLines={1}
          >
            Hola, {displayName}! 👋
          </Text>
        </View>

        <View className="flex-row items-center gap-4 pl-3">
          <View className="flex-row items-center gap-1.5">
            <SymbolView
              name={{
                ios: "flame.fill",
                android: "local_fire_department",
                web: "local_fire_department",
              }}
              size={25}
              tintColor="#f36b2b"
            />
            <Text className="font-poppins-medium text-[15px] text-ink-muted">
              {homeProgress.streakDays}
            </Text>
          </View>
          <SymbolView
            name={{ ios: "bell", android: "notifications_none", web: "notifications_none" }}
            size={23}
            tintColor="#18213a"
            weight="medium"
          />
        </View>
      </View>

      <View className="h-[116px] flex-row items-center justify-between rounded-[22px] bg-[#fff8ee] px-5">
        <View className="flex-1 gap-1.5">
          <Text className="font-poppins-medium text-[14px] leading-5 text-ink">
            Daily goal
          </Text>
          <View className="flex-row items-baseline gap-1.5">
            <Text className="font-poppins-semibold text-[23px] leading-7 text-ink">
              {homeProgress.xpToday}
            </Text>
            <Text className="font-poppins-medium text-[14px] text-ink-muted">
              / {homeProgress.dailyGoalXp} XP
            </Text>
          </View>
          <View className="h-[9px] w-full overflow-hidden rounded-full bg-[#f8e6d0]">
            <View
              className="h-full rounded-full bg-[#f3943c]"
              style={{ width: `${progress}%` }}
            />
          </View>
        </View>
        <Image
          className="ml-3 h-[94px] w-[94px]"
          contentFit="contain"
          source={images.treasure}
        />
      </View>

      <View className="relative h-[166px] overflow-hidden rounded-[22px] bg-[#6045ed] px-5 py-4">
        <View className="absolute -right-5 -top-10 h-40 w-40 rounded-full bg-white/10" />
        <View className="absolute bottom-[-52px] right-[-35px] h-[112px] w-[278px] rounded-full bg-[#4e48ca]" />
        <View className="absolute bottom-[-62px] right-[-18px] h-[98px] w-[190px] rounded-t-full bg-[#6b9d36]" />
        <Image
          className="absolute bottom-0 right-0 h-[166px] w-[166px]"
          contentFit="contain"
          source={images.palace}
        />
        <View className="relative z-10 w-[65%] flex-1 items-start justify-center gap-1">
          <Text className="font-poppins-medium text-[14px] leading-5 text-white/90">
            Continue learning
          </Text>
          <Text
            className="font-poppins-semibold text-[25px] leading-8 text-white"
            numberOfLines={1}
          >
            {language.name}
          </Text>
          <Text className="font-poppins-medium text-[15px] leading-5 text-white/90">
            A1 · Unit {currentUnit?.order ?? 1}
          </Text>
          {currentLesson ? (
            <Pressable
              accessibilityLabel={`Continue ${currentLesson.title}`}
              accessibilityRole="button"
              className="mt-1 items-center justify-center rounded-[14px] bg-white px-4 py-2 active:opacity-80"
              onPress={() => router.push("/(tabs)/learn")}
            >
              <Text className="font-poppins-semibold text-[14px] leading-5 text-lingua-purple">
                Continue
              </Text>
            </Pressable>
          ) : (
            <Text className="mt-1 font-poppins-medium text-[12px] leading-4 text-white/90">
              Lessons coming soon
            </Text>
          )}
        </View>
      </View>

      <View className="gap-3">
        <View className="flex-row items-center justify-between">
          <Text className="font-poppins-semibold text-[17px] leading-6 text-ink">
            Today’s plan
          </Text>
          <Pressable
            accessibilityLabel="View all lessons"
            accessibilityRole="button"
            className="py-1 pl-3 active:opacity-70"
            onPress={() => router.push("/(tabs)/learn")}
          >
            <Text className="font-poppins-semibold text-[14px] leading-5 text-lingua-purple">
              View all
            </Text>
          </Pressable>
        </View>

        {todayPlan.length > 0 ? (
          <View className="gap-2">
            {todayPlan.map((item) => {
              const icon = PLAN_ICONS[item.kind];
              return (
                <View
                  key={item.id}
                  className="min-h-[54px] flex-row items-center gap-4"
                >
                  <View
                    className={`h-[42px] w-[42px] items-center justify-center rounded-[12px] ${icon.tile}`}
                  >
                    <SymbolView
                      name={icon.name}
                      size={22}
                      tintColor="#ffffff"
                      weight="medium"
                    />
                  </View>
                  <View className="min-w-0 flex-1 gap-0.5">
                    <Text className="font-poppins-semibold text-[14px] leading-5 text-ink">
                      {item.title}
                    </Text>
                    <Text
                      className="font-poppins-medium text-[13px] leading-5 text-ink-muted"
                      numberOfLines={1}
                    >
                      {item.subtitle}
                    </Text>
                  </View>
                  {item.isComplete ? (
                    <View className="h-6 w-6 items-center justify-center rounded-full bg-lingua-purple">
                      <SymbolView
                        name={{ ios: "checkmark", android: "check", web: "check" }}
                        size={14}
                        tintColor="#ffffff"
                        weight="bold"
                      />
                    </View>
                  ) : (
                    <View className="h-6 w-6 rounded-full border-2 border-[#a5a9b8]" />
                  )}
                </View>
              );
            })}
          </View>
        ) : (
          <Text className="py-3 font-poppins-medium text-[13px] leading-5 text-ink-muted">
            Lessons for {language.name} are coming soon.
          </Text>
        )}
      </View>

    </ScrollView>
  );
}