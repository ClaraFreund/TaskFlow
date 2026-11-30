import { TachesProvider } from "@/context/TachesContext";
import { COULEURS } from "@/styles/couleurs";
import { DefaultTheme, ThemeProvider } from "expo-router";
import { Tabs } from "expo-router/js-tabs";
import { SymbolView } from "expo-symbols";

const THEME = {
  ...DefaultTheme,
  colors: { ...DefaultTheme.colors, background: COULEURS.blanc, primary: COULEURS.primaire },
};

// Tab Navigator racine : onglet "Tâches" (qui contient un Stack) + onglet "Profil"
export default function RootLayout() {
  return (
    <ThemeProvider value={THEME}>
      <TachesProvider>
        <Tabs
          screenOptions={{
            tabBarActiveTintColor: COULEURS.primaire,
            tabBarInactiveTintColor: COULEURS.muted,
          }}
        >
          <Tabs.Screen
            name="(taches)"
            options={{
              title: "Tâches",
              headerShown: false, // le Stack de l'onglet affiche son propre en-tête
              tabBarIcon: ({ color, size }) => (
                <SymbolView
                  name={{ ios: "checklist", android: "checklist", web: "checklist" }}
                  tintColor={color}
                  size={size}
                />
              ),
            }}
          />
          <Tabs.Screen
            name="profil"
            options={{
              title: "Profil",
              tabBarIcon: ({ color, size }) => (
                <SymbolView
                  name={{ ios: "person.crop.circle", android: "person", web: "person" }}
                  tintColor={color}
                  size={size}
                />
              ),
            }}
          />
        </Tabs>
      </TachesProvider>
    </ThemeProvider>
  );
}
