import { SymbolView } from "expo-symbols";
import type { BottomTabBarProps } from "expo-router/js-tabs";
import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const TAB_ITEMS = {
  index: {
    label: "Home",
    icon: { ios: "house.fill", android: "home", web: "home" },
  },
  learn: {
    label: "Learn",
    icon: { ios: "book.closed", android: "menu_book", web: "menu_book" },
  },
  "ai-teacher": {
    label: "AI Teacher",
    icon: {
      ios: "person.wave.2",
      android: "record_voice_over",
      web: "record_voice_over",
    },
  },
  chat: {
    label: "Chat",
    icon: {
      ios: "bubble.left",
      android: "chat_bubble_outline",
      web: "chat_bubble_outline",
    },
  },
  profile: {
    label: "Profile",
    icon: {
      ios: "person.crop.circle",
      android: "person_outline",
      web: "person_outline",
    },
  },
} as const;

export function CustomTabBar({
  state,
  descriptors,
  emitter,
  navigateToTab,
}: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      className="mx-3 mb-1 rounded-[30px] border border-[#f2f2f7] bg-white px-2 pt-2 shadow-lg shadow-slate-900/10"
      style={{ paddingBottom: Math.max(insets.bottom, 8) }}
    >
      <View className="h-[62px] flex-row items-center">
        {state.routes.map((route, index) => {
          const item = TAB_ITEMS[route.name as keyof typeof TAB_ITEMS];
          const { options } = descriptors[route.key];
          const isFocused = state.index === index;

          const handlePress = () => {
            const event = emitter.emit({
              type: "tabPress",
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigateToTab(route.key);
            }
          };

          return (
            <Pressable
              key={route.key}
              accessibilityLabel={options.tabBarAccessibilityLabel ?? item.label}
              accessibilityRole="tab"
              accessibilityState={{ selected: isFocused }}
              className="h-full flex-1 items-center justify-center gap-1 active:opacity-75"
              onLongPress={() =>
                emitter.emit({ type: "tabLongPress", target: route.key })
              }
              onPress={handlePress}
              testID={options.tabBarButtonTestID}
            >
              <SymbolView
                name={item.icon}
                size={23}
                tintColor={isFocused ? "#6c4ef5" : "#858ba0"}
                weight="medium"
              />
              <Text
                className={`font-poppins-medium text-[11px] leading-4 ${
                  isFocused ? "text-lingua-purple" : "text-ink-muted"
                }`}
              >
                {item.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}