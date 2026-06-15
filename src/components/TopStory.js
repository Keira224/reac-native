import { ImageBackground, Pressable, StyleSheet, Text, View } from "react-native";

export default function TopStory({ article, isFavorite, onOpen, onToggleFavorite }) {
  if (!article) {
    return null;
  }

  return (
    <View style={styles.wrapper}>
      <ImageBackground source={{ uri: article.image }} style={styles.image} imageStyle={styles.imageRadius}>
        <View style={styles.overlay}>
          <View style={styles.topRow}>
            <Text style={styles.liveBadge}>{article.isLive ? "DIRECT" : "A LA UNE"}</Text>
            <Pressable
              accessibilityRole="button"
              onPress={() => onToggleFavorite(article)}
              style={[styles.saveButton, isFavorite && styles.saveButtonActive]}
            >
              <Text style={[styles.saveText, isFavorite && styles.saveTextActive]}>
                {isFavorite ? "Sauve" : "Favori"}
              </Text>
            </Pressable>
          </View>
          <Pressable accessibilityRole="button" onPress={() => onOpen(article)} style={styles.storyLink}>
            <Text style={styles.category}>{article.category}</Text>
            <Text style={styles.title}>{article.title}</Text>
            <Text style={styles.meta}>{article.time} | {article.readTime}</Text>
          </Pressable>
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: 8,
    marginBottom: 14,
    overflow: "hidden",
  },
  image: {
    height: 300,
    justifyContent: "flex-end",
    width: "100%",
  },
  imageRadius: {
    borderRadius: 8,
  },
  overlay: {
    backgroundColor: "rgba(4, 17, 38, 0.55)",
    flex: 1,
    justifyContent: "space-between",
    padding: 16,
  },
  topRow: {
    alignItems: "flex-start",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  storyLink: {
    borderRadius: 8,
  },
  liveBadge: {
    backgroundColor: "#e30613",
    borderRadius: 4,
    color: "#ffffff",
    fontSize: 12,
    fontWeight: "900",
    overflow: "hidden",
    paddingHorizontal: 9,
    paddingVertical: 5,
  },
  saveButton: {
    backgroundColor: "rgba(255,255,255,0.92)",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  saveButtonActive: {
    backgroundColor: "#ffd84d",
  },
  saveText: {
    color: "#0b1f3a",
    fontSize: 12,
    fontWeight: "800",
  },
  saveTextActive: {
    color: "#0b1f3a",
  },
  category: {
    color: "#ffd84d",
    fontSize: 12,
    fontWeight: "900",
    marginBottom: 6,
    textTransform: "uppercase",
  },
  title: {
    color: "#ffffff",
    fontSize: 26,
    fontWeight: "900",
    lineHeight: 31,
  },
  meta: {
    color: "#d9e2f1",
    fontSize: 13,
    fontWeight: "700",
    marginTop: 10,
  },
});
