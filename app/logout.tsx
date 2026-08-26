import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radii, spacing } from '../theme';

export default function Logout() {
  const [loggedOut, setLoggedOut] = useState(false);

  return (
    <View style={styles.screen}>
      <Ionicons name="log-out-outline" size={40} color={colors.accent} />
      <Text style={styles.title}>
        {loggedOut ? "You've been logged out" : 'Log out of Pokedex?'}
      </Text>
      {!loggedOut && (
        <TouchableOpacity style={styles.button} onPress={() => setLoggedOut(true)}>
          <Text style={styles.buttonText}>Confirm Logout</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginTop: spacing.md,
  },
  button: {
    backgroundColor: colors.accent,
    borderRadius: radii.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    marginTop: spacing.lg,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});
