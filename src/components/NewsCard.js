import { Image } from "expo-image";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { useTheme } from "../context/ThemeContext";
import { formatDate } from "../utils/formatDate";

export default function NewsCard({ article, isFavorite, onOpen, onToggleFavorite }) {
  const { colors } = useTheme();

  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => onOpen(article)}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: colors.card, borderColor: colors.border, opacity: pressed ? 0.88 : 1 },
      ]}
    >
      <Image source={{ uri: article.image }} style={styles.image} contentFit="cover" transition={180} />
      <View style={styles.body}>
        <View style={styles.metaRow}>
          <Text style={[styles.category, { color: colors.primary }]}>{article.category}</Text>
          <Text style={[styles.date, { color: colors.muted }]}>{formatDate(article.publishedAt)}</Text>
        </View>
        <Text style={[styles.title, { color: colors.text }]} numberOfLines={2}>
          {article.title}
        </Text>
        <Text style={[styles.description, { color: colors.muted }]} numberOfLines={2}>
          {article.description}
        </Text>
        <View style={styles.footer}>
          <Text style={[styles.source, { color: colors.secondary }]} numberOfLines={1}>
            {article.source} - {article.author}
          </Text>
          <Pressable
            accessibilityRole="button"
            onPress={(event) => {
              event.stopPropagation();
              onToggleFavorite(article);
            }}
            style={[styles.favoriteButton, { borderColor: colors.border }]}
          >
            <Text style={[styles.favoriteText, { color: isFavorite ? colors.primary : colors.muted }]}>
              {isFavorite ? "Favori" : "Sauver"}
            </Text>
          </Pressable>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 14,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 2,
  },
  image: {
    aspectRatio: 16 / 9,
    width: "100%",
  },
  body: {
    padding: 14,
  },
  metaRow: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  category: {
    fontSize: 12,
    fontWeight: "900",
    textTransform: "uppercase",
  },
  date: {
    fontSize: 11,
    fontWeight: "700",
  },
  title: {
    fontSize: 18,
    fontWeight: "900",
    lineHeight: 23,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
    marginTop: 7,
  },
  footer: {
    alignItems: "center",
    flexDirection: "row",
    gap: 10,
    justifyContent: "space-between",
    marginTop: 12,
  },
  source: {
    flex: 1,
    fontSize: 12,
    fontWeight: "800",
  },
  favoriteButton: {
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  favoriteText: {
    fontSize: 12,
    fontWeight: "900",
  },
});
