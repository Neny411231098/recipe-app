import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { COLOR } from "../../constants/color";

const TabLayouts = () => {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: COLOR.Active,
        tabBarInactiveTintColor: COLOR.Inactive,
        tabBarStyle: {
          backgroundColor: COLOR.white,
          borderTopColor: COLOR.border,
          borderTopWidth: 1,
          paddingBottom: 8,
          paddingTop: 10,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "600",
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="recipe"
        options={{
          title: "Recipe",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="receipt" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
};

export default TabLayouts;
