import { useTaches } from "@/context/TachesContext";
import { COULEURS } from "@/styles/couleurs";
import { StyleSheet, Text, View } from "react-native";

// À personnaliser avec vos informations
const UTILISATEUR = {
  nom: "Prénom Nom",
  email: "prenom.nom@exemple.fr",
};

export default function ProfilScreen() {
  const { taches } = useTaches();
  const nbTerminees = taches.filter((t) => t.terminee).length;

  return (
    <View style={styles.container}>
      <Text style={styles.nom}>{UTILISATEUR.nom}</Text>
      <Text style={styles.text}>{UTILISATEUR.email}</Text>
      <Text style={styles.text}>
        {nbTerminees} tâche(s) terminée(s) sur {taches.length}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 8,
    padding: 20,
    backgroundColor: COULEURS.blanc,
  },
  nom: {
    color: COULEURS.texte,
    fontSize: 24,
    fontWeight: "bold",
  },
  text: {
    color: COULEURS.muted,
    fontSize: 16,
  },
});
