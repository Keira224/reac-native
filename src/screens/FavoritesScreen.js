import { FlatList, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import EmptyState from "../components/EmptyState";
import NewsCard from "../components/NewsCard";
import { useTheme } from "../context/ThemeContext";
import { useNewsStore } from "../store/useNewsStore";

export default function FavoritesScreen({ navigation }) {
  const { colors } = useTheme();
  const { favorites, toggleFavorite, isFavorite } = useNewsStore();

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <Text style={[styles.title, { color: colors.text }]}>Mes favoris</Text>
        }
        renderItem={({ item }) => (
          <NewsCard
            article={item}
            isFavorite={isFavorite(item.id)}
            onOpen={(article) => navigation.navigate("Details", { articleId: article.id, article })}
            onToggleFavorite={toggleFavorite}
          />
        )}
        ListEmptyComponent={
          <EmptyState
            title="Aucun favori"
            message="Les articles sauvegardes depuis l'accueil apparaitront ici."
          />
        }
        initialNumToRender={6}
        maxToRenderPerBatch={6}
        windowSize={7}
        removeClippedSubviews
        showsVerticalScrollIndicator={false}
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
  title: {
    fontSize: 28,
    fontWeight: "900",
    marginBottom: 16,
  },
});
