import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useTheme } from "../context/ThemeContext";
import { useNewsStore } from "../store/useNewsStore";
import { APP_NAME } from "../utils/constants";

export default function SettingsScreen() {
  const { colors, isDark, toggleTheme } = useTheme();
  const { favorites, news } = useNewsStore();

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <View style={styles.container}>
        <Text style={[styles.title, { color: colors.text }]}>Parametres</Text>

        <View style={[styles.panel, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.panelTitle, { color: colors.text }]}>{APP_NAME}</Text>
          <Text style={[styles.panelText, { color: colors.muted }]}>
            Application Expo de flux d'actualites avec JSON local, API REST, favoris persistants et
            theme clair/sombre.
          </Text>
        </View>

        <View style={[styles.row, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View>
            <Text style={[styles.rowTitle, { color: colors.text }]}>Mode sombre</Text>
            <Text style={[styles.rowText, { color: colors.muted }]}>
              Interface actuelle: {isDark ? "sombre" : "claire"}
            </Text>
          </View>
          <Pressable
            accessibilityRole="switch"
            accessibilityState={{ checked: isDark }}
            onPress={toggleTheme}
            style={[styles.switch, { backgroundColor: isDark ? colors.primary : colors.border }]}
          >
            <View style={[styles.knob, isDark && styles.knobActive]} />
          </Pressable>
        </View>

        <View style={[styles.metrics, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.metric, { color: colors.text }]}>Articles charges: {news.length}</Text>
          <Text style={[styles.metric, { color: colors.text }]}>Favoris sauvegardes: {favorites.length}</Text>
          <Text style={[styles.note, { color: colors.muted }]}>
            Les favoris et le theme sont conserves avec AsyncStorage.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    padding: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: "900",
    marginBottom: 16,
  },
  panel: {
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 12,
    padding: 16,
  },
  panelTitle: {
    fontSize: 18,
    fontWeight: "900",
  },
  panelText: {
    fontSize: 14,
    lineHeight: 21,
    marginTop: 6,
  },
  row: {
    alignItems: "center",
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
    padding: 16,
  },
  rowTitle: {
    fontSize: 16,
    fontWeight: "900",
  },
  rowText: {
    fontSize: 13,
    fontWeight: "700",
    marginTop: 3,
  },
  switch: {
    borderRadius: 8,
    height: 32,
    justifyContent: "center",
    padding: 3,
    width: 56,
  },
  knob: {
    backgroundColor: "#ffffff",
    borderRadius: 7,
    height: 26,
    width: 26,
  },
  knobActive: {
    alignSelf: "flex-end",
  },
  metrics: {
    borderRadius: 8,
    borderWidth: 1,
    padding: 16,
  },
  metric: {
    fontSize: 15,
    fontWeight: "800",
    marginBottom: 6,
  },
  note: {
    fontSize: 13,
    lineHeight: 20,
    marginTop: 6,
  },
});
