import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useTheme } from "../context/ThemeContext";
import { useNewsStore } from "../store/useNewsStore";
import { CATEGORIES } from "../utils/constants";

export default function CategoriesScreen({ navigation }) {
  const { colors } = useTheme();
  const { news, selectedCategory, setSelectedCategory } = useNewsStore();

  const countByCategory = (category) => {
    if (category === "Toutes") {
      return news.length;
    }

    return news.filter((article) => article.category === category).length;
  };

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <FlatList
        data={CATEGORIES}
        keyExtractor={(item) => item}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={[styles.title, { color: colors.text }]}>Categories</Text>
            <Text style={[styles.subtitle, { color: colors.muted }]}>
              Filtrez le flux par rubrique pour aller directement a l'information utile.
            </Text>
          </View>
        }
        renderItem={({ item }) => {
          const active = selectedCategory === item;

          return (
            <Pressable
              accessibilityRole="button"
              onPress={() => {
                setSelectedCategory(item);
                navigation.navigate("Accueil");
              }}
              style={[
                styles.row,
                {
                  backgroundColor: active ? colors.primary : colors.card,
                  borderColor: active ? colors.primary : colors.border,
                },
              ]}
            >
              <Text style={[styles.category, { color: active ? "#ffffff" : colors.text }]}>{item}</Text>
              <Text style={[styles.count, { color: active ? "#ffffff" : colors.muted }]}>
                {countByCategory(item)} articles
              </Text>
            </Pressable>
          );
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  list: {
    padding: 16,
    paddingBottom: 28,
  },
  header: {
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: "900",
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 21,
    marginTop: 6,
  },
  row: {
    alignItems: "center",
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
    padding: 16,
  },
  category: {
    fontSize: 16,
    fontWeight: "900",
  },
  count: {
    fontSize: 13,
    fontWeight: "800",
  },
});
