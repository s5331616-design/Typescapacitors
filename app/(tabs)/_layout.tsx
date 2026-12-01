import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { Platform, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { palette } from "@/components/palette";

const iconNames = {
  index: ["home-outline", "home"],
  types: ["hardware-chip-outline", "hardware-chip"],
  tools: ["calculator-outline", "calculator"],
} as const;
const labels: Record<string, string> = { index: "الرئيسية", types: "الأنواع", tools: "الأدوات" };

export default function TabLayout() {
  const insets = useSafeAreaInsets();
  const bottom = Platform.OS === "web" ? 10 : Math.max(insets.bottom, 8);
  return (
    <Tabs screenOptions={({ route }) => {
      const names = iconNames[route.name as keyof typeof iconNames] ?? iconNames.index;
      return {
        headerShown: false,
        tabBarHideOnKeyboard: true,
        tabBarLabel: labels[route.name] ?? "",
        tabBarIcon: ({ focused, color, size }) => <Ionicons name={names[focused ? 1 : 0]} size={size} color={color} />,
        tabBarActiveTintColor: palette.tealDark,
        tabBarInactiveTintColor: palette.muted,
        tabBarStyle: [styles.bar, { height: 60 + bottom, paddingBottom: bottom }],
        tabBarLabelStyle: styles.label,
        tabBarItemStyle: styles.item,
      };
    }}>
      <Tabs.Screen name="index" />
      <Tabs.Screen name="types" />
      <Tabs.Screen name="tools" />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  bar: { backgroundColor: palette.white, borderTopColor: palette.border, borderTopWidth: StyleSheet.hairlineWidth, paddingTop: 6 },
  label: { fontSize: 11, fontWeight: "700" },
  item: { minHeight: 52 },
});
