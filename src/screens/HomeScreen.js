import { useEffect, useMemo, useState } from "react";
import { FlatList, RefreshControl, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import CategoryChip from "../components/CategoryChip";
import EmptyState from "../components/EmptyState";
import ErrorState from "../components/ErrorState";
import Loader from "../components/Loader";
import NewsCard from "../components/NewsCard";
import SearchBar from "../components/SearchBar";
import { useTheme } from "../context/ThemeContext";
import { useNewsStore } from "../store/useNewsStore";
import { APP_NAME, CATEGORIES } from "../utils/constants";

export default function HomeScreen({ navigation }) {
  const { colors } = useTheme();
  const [localSearch, setLocalSearch] = useState("");

  const {
    news,
    favorites,
    loading,
    error,
    selectedCategory,
    searchQuery,
    hasMore,
    fetchNews,
    refreshNews,
    setSearchQuery,
    setSelectedCategory,
    toggleFavorite,
    isFavorite,
  } = useNewsStore();

  useEffect(() => {
    fetchNews({ reset: true });
  }, [fetchNews, selectedCategory, searchQuery]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchQuery(localSearch);
    }, 350);

    return () => clearTimeout(timer);
  }, [localSearch, setSearchQuery]);

  const headline = news[0];
  const regularNews = useMemo(() => news.slice(headline ? 1 : 0), [headline, news]);

  const openArticle = (article) => {
    navigation.navigate("Details", { articleId: article.id, article });
  };

  const renderHeader = () => (
    <View>
      <View style={styles.header}>
        <View>
          <Text style={[styles.kicker, { color: colors.primary }]}>Info Guinee et monde</Text>
          <Text style={[styles.logo, { color: colors.text }]}>{APP_NAME}</Text>
        </View>
        <View style={[styles.liveBadge, { backgroundColor: colors.secondary }]}>
          <Text style={styles.liveText}>DIRECT</Text>
        </View>
      </View>

      <View style={styles.stats}>
        <View style={[styles.statBox, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.statValue, { color: colors.primary }]}>{news.length}</Text>
          <Text style={[styles.statLabel, { color: colors.muted }]}>articles</Text>
        </View>
        <View style={[styles.statBox, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.statValue, { color: colors.primary }]}>{favorites.length}</Text>
          <Text style={[styles.statLabel, { color: colors.muted }]}>favoris</Text>
        </View>
        <View style={[styles.statBox, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.statValue, { color: colors.primary }]}>24h</Text>
          <Text style={[styles.statLabel, { color: colors.muted }]}>veille</Text>
        </View>
      </View>

      <SearchBar value={localSearch} onChange={setLocalSearch} />

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categories}>
        {CATEGORIES.map((category) => (
          <CategoryChip
            key={category}
            label={category}
            active={selectedCategory === category}
            onPress={() => setSelectedCategory(category)}
          />
        ))}
      </ScrollView>

      {headline ? (
        <View style={styles.headline}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>A la une</Text>
          <NewsCard
            article={headline}
            isFavorite={isFavorite(headline.id)}
            onOpen={openArticle}
            onToggleFavorite={toggleFavorite}
          />
        </View>
      ) : null}

      <Text style={[styles.sectionTitle, { color: colors.text }]}>Dernieres actualites</Text>
    </View>
  );

  if (loading && news.length === 0) {
    return (
      <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
        <Loader />
      </SafeAreaView>
    );
  }

  if (error && news.length === 0) {
    return (
      <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
        <ErrorState message={error} onRetry={() => fetchNews({ reset: true })} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <FlatList
        data={regularNews}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListHeaderComponent={renderHeader}
        renderItem={({ item }) => (
          <NewsCard
            article={item}
            isFavorite={isFavorite(item.id)}
            onOpen={openArticle}
            onToggleFavorite={toggleFavorite}
          />
        )}
        ListEmptyComponent={
          !loading ? (
            <EmptyState
              title="Aucune actualite trouvee"
              message="Essayez une autre recherche ou une autre categorie."
            />
          ) : null
        }
        ListFooterComponent={loading && hasMore ? <Loader label="Chargement de la suite..." /> : null}
        refreshControl={
          <RefreshControl
            refreshing={loading && news.length > 0}
            onRefresh={refreshNews}
            tintColor={colors.primary}
          />
        }
        initialNumToRender={6}
        maxToRenderPerBatch={6}
        windowSize={7}
        removeClippedSubviews
        onEndReached={() => fetchNews()}
        onEndReachedThreshold={0.45}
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
  header: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 14,
  },
  kicker: {
    fontSize: 12,
    fontWeight: "900",
    textTransform: "uppercase",
  },
  logo: {
    fontSize: 32,
    fontWeight: "900",
    letterSpacing: 0,
  },
  liveBadge: {
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  liveText: {
    color: "#ffffff",
    fontSize: 12,
    fontWeight: "900",
  },
  stats: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 14,
  },
  statBox: {
    borderRadius: 8,
    borderWidth: 1,
    flex: 1,
    padding: 12,
  },
  statValue: {
    fontSize: 19,
    fontWeight: "900",
  },
  statLabel: {
    fontSize: 12,
    fontWeight: "800",
    marginTop: 2,
  },
  categories: {
    marginBottom: 16,
  },
  headline: {
    marginBottom: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "900",
    marginBottom: 10,
  },
});
