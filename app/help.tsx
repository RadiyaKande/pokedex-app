import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing } from '../theme';

const faqs = [
  {
    q: 'Where does the Pokemon data come from?',
    a: 'All Pokemon data and images are fetched live from the PokeAPI (pokeapi.co).',
  },
  {
    q: 'How do I favourite a Pokemon?',
    a: 'Tap the star icon on any Pokemon card on the Home screen.',
  },
  {
    q: 'The list is not loading, what do I do?',
    a: 'Check your internet connection and try reopening the Home tab.',
  },
];

export default function Help() {
  return (
    <View style={styles.screen}>
      {faqs.map((item, index) => (
        <View key={index} style={styles.item}>
          <Text style={styles.question}>Q: {item.q}</Text>
          <Text style={styles.answer}>A: {item.a}</Text>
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
  item: {
    marginBottom: spacing.md,
  },
  question: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
  },
  answer: {
    fontSize: 13,
    color: colors.subtitle,
    marginTop: 4,
  },
});
