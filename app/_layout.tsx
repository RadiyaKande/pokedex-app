import { Drawer } from 'expo-router/drawer';
import { colors } from '../theme';

export default function RootLayout() {
  return (
    <Drawer
      screenOptions={{
        headerStyle: { backgroundColor: colors.background },
        headerTintColor: colors.text,
        headerShadowVisible: false,
        drawerActiveTintColor: colors.accent,
      }}
    >
      <Drawer.Screen
        name="(tabs)"
        options={{ title: 'Pokedex', drawerLabel: 'Pokedex' }}
      />
      <Drawer.Screen
        name="settings"
        options={{ title: 'Settings', drawerLabel: 'Settings' }}
      />
      <Drawer.Screen
        name="help"
        options={{ title: 'Help & Support', drawerLabel: 'Help & Support' }}
      />
      <Drawer.Screen
        name="logout"
        options={{ title: 'Logout', drawerLabel: 'Logout' }}
      />
    </Drawer>
  );
}
