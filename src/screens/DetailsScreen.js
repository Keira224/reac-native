import { Image } from "expo-image";
import { Linking, Pressable, ScrollView, Share, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import EmptyState from "../components/EmptyState";
import { useTheme } from "../context/ThemeContext";
import { useNewsStore } from "../store/useNewsStore";
import { formatDate } from "../utils/formatDate";

export default function DetailsScreen({ route }) {
  const { colors } = useTheme();
  const { articleId, article: routeArticle } = route.params || {};
  const { news, favorites, toggleFavorite, isFavorite } = useNewsStore();
  const article =
    routeArticle ||
    news.find((item) => item.id === articleId) ||
    favorites.find((item) => item.id === articleId);

  if (!article) {
    return (
      <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
        <EmptyState title="Article introuvable" message="Rechargez le flux puis reessayez." />
      </SafeAreaView>
    );
  }

  const favorite = isFavorite(article.id);

  const shareArticle = async () => {
    await Share.share({
      title: article.title,
      message: `${article.title}\n\n${article.url || article.description}`,
    });
  };

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Image source={{ uri: article.image }} style={styles.image} contentFit="cover" transition={200} />
        <View style={styles.metaRow}>
          <Text style={[styles.category, { color: colors.primary }]}>{article.category}</Text>
          <Text style={[styles.date, { color: colors.muted }]}>{formatDate(article.publishedAt)}</Text>
        </View>
        <Text style={[styles.title, { color: colors.text }]}>{article.title}</Text>
        <Text style={[styles.description, { color: colors.muted }]}>{article.description}</Text>
        <View style={[styles.sourceBox, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.source, { color: colors.text }]}>{article.source}</Text>
          <Text style={[styles.author, { color: colors.muted }]}>Par {article.author}</Text>
        </View>
        <Text style={[styles.contentText, { color: colors.text }]}>{article.content}</Text>

        <View style={styles.actions}>
          <Pressable
            accessibilityRole="button"
            onPress={() => toggleFavorite(article)}
            style={[styles.actionButton, { backgroundColor: colors.primary }]}
          >
            <Text style={styles.actionText}>{favorite ? "Retirer des favoris" : "Ajouter aux favoris"}</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            onPress={shareArticle}
            style={[styles.secondaryButton, { borderColor: colors.border }]}
          >
            <Text style={[styles.secondaryText, { color: colors.text }]}>Partager</Text>
          </Pressable>
        </View>

        {article.url ? (
          <Pressable onPress={() => Linking.openURL(article.url)} style={styles.linkButton}>
            <Text style={[styles.linkText, { color: colors.secondary }]}>Lire la source originale</Text>
          </Pressable>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  image: {
    aspectRatio: 16 / 10,
    borderRadius: 8,
    width: "100%",
  },
  metaRow: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 16,
  },
  category: {
    fontSize: 12,
    fontWeight: "900",
    textTransform: "uppercase",
  },
  date: {
    fontSize: 12,
    fontWeight: "700",
  },
  title: {
    fontSize: 28,
    fontWeight: "900",
    lineHeight: 34,
    marginTop: 10,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    marginTop: 10,
  },
  sourceBox: {
    borderRadius: 8,
    borderWidth: 1,
    marginTop: 18,
    padding: 14,
  },
  source: {
    fontSize: 15,
    fontWeight: "900",
  },
  author: {
    fontSize: 13,
    fontWeight: "700",
    marginTop: 3,
  },
  contentText: {
    fontSize: 16,
    lineHeight: 26,
    marginTop: 18,
  },
  actions: {
    flexDirection: "row",
    gap: 10,
    marginTop: 22,
  },
  actionButton: {
    alignItems: "center",
    borderRadius: 8,
    flex: 1,
    paddingVertical: 13,
  },
  actionText: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "900",
  },
  secondaryButton: {
    alignItems: "center",
    borderRadius: 8,
    borderWidth: 1,
    flex: 1,
    paddingVertical: 13,
  },
  secondaryText: {
    fontSize: 14,
    fontWeight: "900",
  },
  linkButton: {
    alignItems: "center",
    marginTop: 18,
  },
  linkText: {
    fontSize: 14,
    fontWeight: "900",
  },
});
