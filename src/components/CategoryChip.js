import { Pressable, StyleSheet, Text } from "react-native";

import { useTheme } from "../context/ThemeContext";

export default function CategoryChip({ label, active, onPress }) {
  const { colors } = useTheme();

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={[
        styles.chip,
        {
          backgroundColor: active ? colors.primary : colors.chip,
          borderColor: active ? colors.primary : colors.border,
        },
      ]}
    >
      <Text style={[styles.text, { color: active ? "#ffffff" : colors.chipText }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    borderRadius: 8,
    borderWidth: 1,
    marginRight: 8,
    paddingHorizontal: 13,
    paddingVertical: 9,
  },
  text: {
    fontSize: 13,
    fontWeight: "900",
  },
});
