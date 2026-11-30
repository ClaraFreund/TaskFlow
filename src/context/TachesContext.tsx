import { createContext, useContext, useState, type ReactNode } from "react";

export type Tache = {
  id: string;
  titre: string;
  categorie: string;
  terminee: boolean;
};

type TachesContextValue = {
  taches: Tache[];
  ajouterTache: (titre: string, categorie: string) => void;
  basculerTache: (id: string) => void;
  supprimerTache: (id: string) => void;
};

// Données du Module 1, devenues l'état initial (elles viendront de l'API au TP4)
const TACHES_INITIALES: Tache[] = [
  { id: "1", titre: "Créer la maquette", categorie: "Design", terminee: true },
  { id: "2", titre: "Installer Expo", categorie: "Setup", terminee: true },
  { id: "3", titre: "Composant TacheCard", categorie: "Dev", terminee: false },
  { id: "4", titre: "Écran d'accueil", categorie: "Dev", terminee: false },
  { id: "5", titre: "Tester sur téléphone", categorie: "QA", terminee: false },
];

const TachesContext = createContext<TachesContextValue | null>(null);

// Le state 'taches' vit à un seul endroit, partagé par tous les écrans
export function TachesProvider({ children }: { children: ReactNode }) {
  const [taches, setTaches] = useState<Tache[]>(TACHES_INITIALES);

  const ajouterTache = (titre: string, categorie: string) => {
    const nouvelle: Tache = {
      id: Date.now().toString(),
      titre,
      categorie,
      terminee: false,
    };
    setTaches((precedentes) => [...precedentes, nouvelle]);
  };

  // .map() renvoie un nouveau tableau : on ne mute jamais l'existant
  const basculerTache = (id: string) => {
    setTaches((precedentes) =>
      precedentes.map((t) => (t.id === id ? { ...t, terminee: !t.terminee } : t)),
    );
  };

  const supprimerTache = (id: string) => {
    setTaches((precedentes) => precedentes.filter((t) => t.id !== id));
  };

  return (
    <TachesContext.Provider value={{ taches, ajouterTache, basculerTache, supprimerTache }}>
      {children}
    </TachesContext.Provider>
  );
}

export function useTaches() {
  const contexte = useContext(TachesContext);
  if (!contexte) {
    throw new Error("useTaches doit être utilisé dans un <TachesProvider>");
  }
  return contexte;
}
