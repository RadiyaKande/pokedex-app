import { Stack } from 'expo-router';
import { colors } from '../../../theme';

export default function HomeStackLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: colors.background },
        headerTintColor: colors.text,
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen name="index" options={{ title: 'Pokedex' }} />
      <Stack.Screen name="[id]" options={{ title: 'Pokemon Details' }} />
    </Stack>
  );
}
