import { Pressable, StyleSheet, Text, View } from "react-native";

export default function BreakingTicker({ article, onOpen }) {
  if (!article) {
    return null;
  }

  return (
    <Pressable accessibilityRole="button" onPress={() => onOpen(article)} style={styles.container}>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>ALERTE</Text>
      </View>
      <Text numberOfLines={1} style={styles.title}>{article.title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    backgroundColor: "#fff7df",
    borderColor: "#f4c430",
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: "row",
    gap: 10,
    marginBottom: 14,
    padding: 10,
  },
  badge: {
    backgroundColor: "#e30613",
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 5,
  },
  badgeText: {
    color: "#ffffff",
    fontSize: 11,
    fontWeight: "900",
  },
  title: {
    color: "#1f2a44",
    flex: 1,
    fontSize: 13,
    fontWeight: "800",
  },
});
