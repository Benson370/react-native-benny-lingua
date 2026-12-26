import { SymbolView } from "expo-symbols";
import type { BottomTabBarProps } from "expo-router/js-tabs";
import { useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Animated, {
  Easing,
  ReduceMotion,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

const ACTIVE_INDICATOR_SIZE = 52;
const INDICATOR_EASING = Easing.bezier(0.77, 0, 0.175, 1);

const TAB_ITEMS = {
  index: {
    label: "Home",
    icon: { ios: "house", android: "home", web: "home" },
  },
  learn: {
    label: "Learn",
    icon: { ios: "book", android: "menu_book", web: "menu_book" },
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
  const indicatorX = useSharedValue(0);
  const [barWidth, setBarWidth] = useState(0);
  const itemWidth = state.routes.length > 0 ? barWidth / state.routes.length : 0;

  useEffect(() => {
    if (itemWidth === 0) {
      return;
    }

    indicatorX.set(
      withTiming(itemWidth * state.index, {
        duration: 250,
        easing: INDICATOR_EASING,
        reduceMotion: ReduceMotion.System,
      }),
    );
  }, [indicatorX, itemWidth, state.index]);

  const indicatorStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: indicatorX.get() }],
  }));

  return (
    <View
      className="mx-3 rounded-[30px] border border-[#f2f2f7] bg-white px-2 pt-2 shadow-lg shadow-slate-900/10"
      style={{ paddingBottom: Math.max(insets.bottom, 8) }}
    >
      <View
        className="relative h-16 flex-row items-center"
        onLayout={({ nativeEvent }) => {
          const nextWidth = nativeEvent.layout.width;
          setBarWidth((currentWidth) =>
            currentWidth === nextWidth ? currentWidth : nextWidth,
          );
        }}
      >
        <Animated.View
          className="absolute top-[6px] z-0 h-[52px] w-[52px] rounded-full bg-lingua-purple"
          pointerEvents="none"
          style={[
            { left: (itemWidth - ACTIVE_INDICATOR_SIZE) / 2 },
            indicatorStyle,
          ]}
        />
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
              className="z-10 h-full flex-1 items-center justify-center active:opacity-80"
              onLongPress={() =>
                emitter.emit({ type: "tabLongPress", target: route.key })
              }
              onPress={handlePress}
              testID={options.tabBarButtonTestID}
            >
              <View
                className={
                  isFocused
                    ? "h-12 w-12 items-center justify-center"
                    : "items-center justify-center"
                }
              >
                <SymbolView
                  name={item.icon}
                  size={24}
                  tintColor={isFocused ? "#ffffff" : "#6b7280"}
                  weight="medium"
                />
              </View>
              {!isFocused && (
                <Text className="font-poppins-medium text-[11px] leading-4 text-ink-muted">
                  {item.label}
                </Text>
              )}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}