import { useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radii, spacing } from '../theme';

// Reusable Pokemon card. Display data comes entirely through props; the
// favourite toggle is local state, so each card instance's heart is
// independent of every other card's.
export default function PokemonCard({ name, image, number, onPress }) {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
      <TouchableOpacity
        style={styles.favoriteButton}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        onPress={() => setIsFavorite((prev) => !prev)}
      >
        <Ionicons
          name={isFavorite ? 'star' : 'star-outline'}
          size={18}
          color={isFavorite ? colors.favorite : colors.subtitle}
        />
      </TouchableOpacity>

      <Image source={{ uri: image }} style={styles.image} resizeMode="contain" />

      <Text style={styles.number}>#{String(number).padStart(3, '0')}</Text>
      <Text style={styles.name} numberOfLines={1}>
        {name}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    padding: spacing.sm,
    margin: spacing.xs,
    alignItems: 'center',
  },
  favoriteButton: {
    alignSelf: 'flex-end',
  },
  image: {
    width: 72,
    height: 72,
  },
  number: {
    fontSize: 11,
    color: colors.subtitle,
    marginTop: spacing.xs,
  },
  name: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.text,
    textTransform: 'capitalize',
    marginTop: 2,
  },
});
