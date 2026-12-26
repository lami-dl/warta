import { ScrollView, StyleSheet, Text } from 'react-native';
import KartuArtikel from '@/components/KartuArtikel';
import { WARNA } from '@/constants/warna';
import { DAFTAR_ARTIKEL } from '@/data/artikel';

export default function Beranda() {
  return (
    <ScrollView style={styles.layar} contentContainerStyle={styles.isi}>
      <Text style={styles.sapaan}>Selamat datang di Warta 👋</Text>
      <Text style={styles.judul}>Baca kabar terbaru hari ini</Text>
      {DAFTAR_ARTIKEL.map((artikel) => (
        <KartuArtikel key={artikel.id} artikel={artikel} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  layar: {
    flex: 1,
  },
  isi: {
    padding: 16,
  },
  sapaan: {
    fontSize: 14,
    color: WARNA.teksRedup,
  },
  judul: {
    fontSize: 22,
    fontWeight: 'bold',
    color: WARNA.teks,
    marginTop: 4,
    marginBottom: 16,
  },
});
