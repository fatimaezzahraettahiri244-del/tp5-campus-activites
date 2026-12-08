import { StyleSheet, Text, View } from 'react-native';

export default function Informations() {
  return (
    <View style={styles.page}>
      <Text style={styles.titre}>À propos de CampusActivités</Text>
      <Text style={styles.texte}>Faculté des Sciences Appliquées — Ouarzazate</Text>
      <Text style={styles.texte}>Module : Développement mobile (IAIL S5)</Text>
      <Text style={styles.note}>
        Toutes les données affichées dans cette application sont locales.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, padding: 24, gap: 14, backgroundColor: '#fff' },
  titre: { fontSize: 23, color: '#00235C', fontWeight: 'bold' },
  texte: { fontSize: 16, color: '#4C5360' },
  note: { marginTop: 10, fontSize: 15, color: '#003796', fontWeight: '600' },
});