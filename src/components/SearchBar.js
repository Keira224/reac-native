import { StyleSheet, TextInput, View } from "react-native";

import { useTheme } from "../context/ThemeContext";

export default function SearchBar({ value, onChange }) {
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <TextInput
        value={value}
        onChangeText={onChange}
        placeholder="Rechercher une actualite..."
        placeholderTextColor={colors.muted}
        style={[styles.input, { color: colors.text }]}
        returnKeyType="search"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 12,
    paddingHorizontal: 14,
  },
  input: {
    fontSize: 15,
    minHeight: 46,
  },
});
