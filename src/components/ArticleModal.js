import {
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function ArticleModal({
  article,
  isFavorite,
  onClose,
  onToggleFavorite,
}) {
  if (!article) {
    return null;
  }

  return (
    <Modal visible animationType="slide" presentationStyle="pageSheet">
      <View style={styles.container}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <Image source={{ uri: article.image }} style={styles.image} />
          <View style={styles.content}>
            <View style={styles.toolbar}>
              <Pressable accessibilityRole="button" onPress={onClose} style={styles.closeButton}>
                <Text style={styles.closeText}>Fermer</Text>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                onPress={() => onToggleFavorite(article)}
                style={[styles.favoriteButton, isFavorite && styles.favoriteActive]}
              >
                <Text style={[styles.favoriteText, isFavorite && styles.favoriteTextActive]}>
                  {isFavorite ? "Retirer" : "Favori"}
                </Text>
              </Pressable>
            </View>

            <Text style={styles.category}>{article.category}</Text>
            <Text style={styles.title}>{article.title}</Text>
            <Text style={styles.meta}>
              {article.author} | {article.date} a {article.time} | {article.readTime}
            </Text>
            <Text style={styles.description}>{article.description}</Text>
            <Text style={styles.body}>{article.content}</Text>
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#ffffff",
    flex: 1,
  },
  image: {
    height: 280,
    width: "100%",
  },
  content: {
    padding: 18,
  },
  toolbar: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 18,
  },
  closeButton: {
    backgroundColor: "#eef2f7",
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  closeText: {
    color: "#0b1f3a",
    fontSize: 14,
    fontWeight: "800",
  },
  favoriteButton: {
    backgroundColor: "#0b3b8c",
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  favoriteActive: {
    backgroundColor: "#ffd84d",
  },
  favoriteText: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "800",
  },
  favoriteTextActive: {
    color: "#0b1f3a",
  },
  category: {
    color: "#0b3b8c",
    fontSize: 13,
    fontWeight: "900",
    marginBottom: 8,
    textTransform: "uppercase",
  },
  title: {
    color: "#081a33",
    fontSize: 28,
    fontWeight: "900",
    lineHeight: 34,
  },
  meta: {
    color: "#667085",
    fontSize: 13,
    fontWeight: "700",
    marginTop: 12,
  },
  description: {
    color: "#25324a",
    fontSize: 18,
    fontWeight: "700",
    lineHeight: 26,
    marginTop: 20,
  },
  body: {
    color: "#344054",
    fontSize: 16,
    lineHeight: 25,
    marginTop: 18,
  },
});
