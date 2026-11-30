import { Stack } from "expo-router";

// Stack Navigator de l'onglet Tâches : Accueil → Ajouter → Detail
export default function TachesStack() {
  return (
    <Stack screenOptions={{ headerBackTitle: "Retour" }}>
      {/* l'accueil affiche son propre titre "Bienvenue sur TaskFlow" */}
      <Stack.Screen name="index" options={{ title: "TaskFlow", headerShown: false }} />
      <Stack.Screen name="ajouter" options={{ title: "Nouvelle tâche" }} />
      <Stack.Screen name="detail/[id]" options={{ title: "Détail" }} />
    </Stack>
  );
}
