import { useTaches } from "@/context/TachesContext";
import { COULEURS } from "@/styles/couleurs";
import { StyleSheet, Text, View } from "react-native";

// À personnaliser avec vos informations
const UTILISATEUR = {
  nom: "Prénom Nom",
  email: "prenom.nom@exemple.fr",
};

function initiales(nom: string) {
  return nom
    .split(" ")
    .filter(Boolean)
    .map((mot) => mot[0].toUpperCase())
    .slice(0, 2)
    .join("");
}

export default function ProfilScreen() {
  const { taches } = useTaches();
  const nbTerminees = taches.filter((t) => t.terminee).length;

  return (
    <View style={styles.ecran}>
      <View style={styles.avatar}>
        <Text style={styles.avatarTexte}>{initiales(UTILISATEUR.nom)}</Text>
      </View>
      <Text style={styles.nom}>{UTILISATEUR.nom}</Text>
      <Text style={styles.info}>{UTILISATEUR.email}</Text>
      <Text style={styles.info}>
        {nbTerminees} tâche{nbTerminees > 1 ? "s" : ""} terminée{nbTerminees > 1 ? "s" : ""} sur{" "}
        {taches.length}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  ecran: {
    flex: 1,
    alignItems: "center",
    gap: 4,
    paddingTop: 48,
    backgroundColor: COULEURS.fond,
  },
  avatar: {
    alignItems: "center",
    justifyContent: "center",
    width: 80,
    height: 80,
    marginBottom: 12,
    borderRadius: 40,
    backgroundColor: COULEURS.accent,
  },
  avatarTexte: {
    color: COULEURS.primaire,
    fontSize: 28,
    fontWeight: "bold",
  },
  nom: {
    color: COULEURS.texte,
    fontSize: 18,
    fontWeight: "bold",
  },
  info: {
    color: COULEURS.muted,
    fontSize: 14,
  },
});
