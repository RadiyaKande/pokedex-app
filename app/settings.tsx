import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radii, spacing } from '../theme';

const options = [
  { icon: 'notifications-outline', label: 'Notifications' },
  { icon: 'moon-outline', label: 'Dark Mode' },
  { icon: 'language-outline', label: 'Language' },
  { icon: 'lock-closed-outline', label: 'Privacy' },
];

export default function Settings() {
  return (
    <View style={styles.screen}>
      {options.map((option) => (
        <View key={option.label} style={styles.row}>
          <Ionicons name={option.icon} size={20} color={colors.subtitle} />
          <Text style={styles.label}>{option.label}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.lg,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  label: {
    fontSize: 14,
    color: colors.text,
    marginLeft: spacing.sm,
  },
});
