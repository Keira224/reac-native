import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import CategoriesScreen from "../screens/CategoriesScreen";
import FavoritesScreen from "../screens/FavoritesScreen";
import HomeScreen from "../screens/HomeScreen";
import SettingsScreen from "../screens/SettingsScreen";
import { useTheme } from "../context/ThemeContext";

const Tab = createBottomTabNavigator();

export default function BottomTabs() {
  const { colors } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: {
          backgroundColor: colors.card,
          borderTopColor: colors.border,
          height: 62,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "900",
        },
      }}
    >
      <Tab.Screen name="Accueil" component={HomeScreen} options={{ tabBarLabel: "Accueil" }} />
      <Tab.Screen name="Categories" component={CategoriesScreen} options={{ tabBarLabel: "Categories" }} />
      <Tab.Screen name="Favoris" component={FavoritesScreen} options={{ tabBarLabel: "Favoris" }} />
      <Tab.Screen name="Parametres" component={SettingsScreen} options={{ tabBarLabel: "Reglages" }} />
    </Tab.Navigator>
  );
}
