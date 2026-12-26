import { Text, View } from "react-native";

type TabPlaceholderProps = {
  title: string;
};

export function TabPlaceholder({ title }: TabPlaceholderProps) {
  return (
    <View className="flex-1 items-center justify-center bg-background px-6">
      <Text className="type-h2 text-lingua-purple">{title}</Text>
      <Text className="type-body-medium mt-2 text-ink-muted">
        This screen is coming soon.
      </Text>
    </View>
  );
}