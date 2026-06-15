import { Pressable, ScrollView, StyleSheet, Text } from "react-native";

export default function CategoryTabs({ categories, selectedCategory, onSelect }) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.content}
    >
      {categories.map((category) => {
        const active = category === selectedCategory;

        return (
          <Pressable
            key={category}
            accessibilityRole="button"
            onPress={() => onSelect(category)}
            style={[styles.tab, active && styles.activeTab]}
          >
            <Text style={[styles.label, active && styles.activeLabel]}>
              {category}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: 8,
    paddingBottom: 12,
  },
  tab: {
    backgroundColor: "#edf2f7",
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 9,
  },
  activeTab: {
    backgroundColor: "#0b3b8c",
  },
  label: {
    color: "#354052",
    fontSize: 13,
    fontWeight: "700",
  },
  activeLabel: {
    color: "#ffffff",
  },
});
