import { useLocalSearchParams, useRouter } from 'expo-router';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { CarteActivite } from '../../components/CarteActivite';
import { activites } from '../../data/activites';

export default function ListeActivites() {
  const { categorie, disponibles } = useLocalSearchParams<{
    categorie?: string;
    disponibles?: string;
  }>();
  const router = useRouter();

  const categorieNorm = categorie?.trim().toLowerCase();
  const seulementDisponibles = disponibles === '1';

  const listeFiltree = activites.filter((act) => {
    const okCategorie = !categorieNorm || act.categorie.toLowerCase() === categorieNorm;
    const okDispo = !seulementDisponibles || act.capacite - act.inscrits > 0;
    return okCategorie && okDispo;
  });

  function appliquerFiltre(params: { categorie?: string; disponibles?: string }) {
    router.setParams({
      categorie: params.categorie ?? '',
      disponibles: params.disponibles ?? '',
    });
  }

  return (
    <View style={styles.page}>
      <Text style={styles.titre}>Programme du campus ({listeFiltree.length})</Text>

      <View style={styles.filtres}>
        <Pressable
          style={[styles.puce, !categorieNorm && !seulementDisponibles && styles.puceActive]}
          onPress={() => appliquerFiltre({})}
        >
          <Text style={[styles.puceTexte, !categorieNorm && !seulementDisponibles && styles.puceTexteActif]}>
            Toutes (6)
          </Text>
        </Pressable>

        <Pressable
          style={[styles.puce, categorieNorm === 'atelier' && !seulementDisponibles && styles.puceActive]}
          onPress={() => appliquerFiltre({ categorie: 'atelier' })}
        >
          <Text
            style={[
              styles.puceTexte,
              categorieNorm === 'atelier' && !seulementDisponibles && styles.puceTexteActif,
            ]}
          >
            Ateliers
          </Text>
        </Pressable>

        <Pressable
          style={[styles.puce, !categorieNorm && seulementDisponibles && styles.puceActive]}
          onPress={() => appliquerFiltre({ disponibles: '1' })}
        >
          <Text
            style={[
              styles.puceTexte,
              !categorieNorm && seulementDisponibles && styles.puceTexteActif,
            ]}
          >
            Disponibles
          </Text>
        </Pressable>

        <Pressable
          style={[styles.puce, categorieNorm === 'atelier' && seulementDisponibles && styles.puceActive]}
          onPress={() => appliquerFiltre({ categorie: 'atelier', disponibles: '1' })}
        >
          <Text
            style={[
              styles.puceTexte,
              categorieNorm === 'atelier' && seulementDisponibles && styles.puceTexteActif,
            ]}
          >
            Ateliers dispo
          </Text>
        </Pressable>
      </View>

      {listeFiltree.length === 0 ? (
        <View style={styles.vide}>
          <Text style={styles.videTitre}>Aucune activité trouvée</Text>
          <Text style={styles.videTexte}>
            Aucun résultat ne correspond aux critères sélectionnés.
          </Text>
          <Pressable style={styles.boutonReset} onPress={() => appliquerFiltre({})}>
            <Text style={styles.boutonResetTexte}>Réinitialiser les filtres</Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={listeFiltree}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <CarteActivite activite={item} />}
          contentContainerStyle={styles.liste}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, padding: 16, backgroundColor: '#fff' },
  titre: { fontSize: 21, fontWeight: 'bold', color: '#00235C', marginBottom: 12 },
  filtres: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 14 },
  puce: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: '#F2F7FD',
    borderWidth: 1,
    borderColor: '#BED1EB',
  },
  puceActive: { backgroundColor: '#003796', borderColor: '#003796' },
  puceTexte: { fontSize: 13, color: '#003796', fontWeight: '600' },
  puceTexteActif: { color: '#fff' },
  liste: { paddingBottom: 22 },
  vide: {
    marginTop: 24,
    padding: 20,
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    alignItems: 'center',
    gap: 10,
  },
  videTitre: { fontSize: 18, fontWeight: 'bold', color: '#00235C' },
  videTexte: { fontSize: 14, color: '#4C5360', textAlign: 'center' },
  boutonReset: { backgroundColor: '#003796', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 10 },
  boutonResetTexte: { color: '#fff', fontWeight: 'bold' },
});