import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

import { useTheme } from "../context/ThemeContext";

export default function Loader({ label = "Chargement des actualites..." }) {
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      <ActivityIndicator color={colors.primary} size="large" />
      <Text style={[styles.text, { color: colors.muted }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    padding: 28,
  },
  text: {
    fontSize: 14,
    fontWeight: "700",
    marginTop: 12,
    textAlign: "center",
  },
});
