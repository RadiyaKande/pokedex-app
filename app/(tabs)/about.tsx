import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing } from '../../theme';

export default function About() {
  return (
    <View style={styles.screen}>
      <Text style={styles.appName}>Pokedex</Text>
      <Text style={styles.description}>
        A simple Pokemon browser built with Expo and React Native, showing live
        data fetched from PokeAPI.
      </Text>
      <Text style={styles.label}>DCIT 324 — Mobile Application Development</Text>
      <Text style={styles.label}>Developed by: Alidu Radiyatu</Text>
      <Text style={styles.label}>Student ID: 22020289</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.lg,
  },
  appName: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.text,
  },
  description: {
    fontSize: 14,
    color: colors.subtitle,
    marginTop: spacing.sm,
    lineHeight: 20,
  },
  label: {
    fontSize: 13,
    color: colors.text,
    marginTop: spacing.md,
  },
});
