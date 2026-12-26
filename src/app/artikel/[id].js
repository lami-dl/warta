import { useEffect, useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LayarError, LayarMemuat } from '@/components/LayarStatus';
import { WARNA } from '@/constants/warna';
import { ambilDetailArtikel, ambilKomentarArtikel } from '@/lib/api';

export default function DetailArtikel() {
  const { id } = useLocalSearchParams();
  const [artikel, setArtikel] = useState(null);
  const [komentar, setKomentar] = useState([]);
  const [memuat, setMemuat] = useState(true);
  const [pesanError, setPesanError] = useState('');

  async function muatDetail() {
    setMemuat(true);
    setPesanError('');
    try {
      const data = await ambilDetailArtikel(id);
      setArtikel(data);
    } catch (error) {
      setPesanError(error.message);
    } finally {
      setMemuat(false);
    }
  }

  async function muatKomentar() {
    try {
      const data = await ambilKomentarArtikel(id);
      setKomentar(data);
    } catch (error) {
      // Komentar hanya tambahan; bila gagal halaman artikel tetap tampil.
      setKomentar([]);
    }
  }

  useEffect(() => {
    muatDetail();
    muatKomentar();
  }, [id]);

  if (memuat) {
    return <LayarMemuat />;
  }

  if (pesanError) {
    return <LayarError pesan={pesanError} onCobaLagi={muatDetail} />;
  }

  return (
    <ScrollView style={styles.layar} contentContainerStyle={styles.isi}>
      <View style={styles.penulis}>
        <Image
          source={{ uri: `https://dummyjson.com/icon/${artikel.userId}/64` }}
          style={styles.avatar}
        />
        <Text style={styles.teksRedup}>Ditulis oleh pengguna #{artikel.userId}</Text>
      </View>

      <Text style={styles.judul}>{artikel.title}</Text>

      <View style={styles.daftarTag}>
        {artikel.tags.map((tag) => (
          <Text key={tag} style={styles.tag}>
            #{tag}
          </Text>
        ))}
      </View>

      <Text style={styles.isiArtikel}>{artikel.body}</Text>

      <View style={styles.barisInfo}>
        <View style={styles.info}>
          <Ionicons name="heart-outline" size={18} color={WARNA.teksRedup} />
          <Text style={styles.teksInfo}>{artikel.reactions.likes} suka</Text>
        </View>
        <View style={styles.info}>
          <Ionicons name="thumbs-down-outline" size={18} color={WARNA.teksRedup} />
          <Text style={styles.teksInfo}>{artikel.reactions.dislikes} tidak suka</Text>
        </View>
        <View style={styles.info}>
          <Ionicons name="eye-outline" size={18} color={WARNA.teksRedup} />
          <Text style={styles.teksInfo}>{artikel.views} dilihat</Text>
        </View>
      </View>

      <Text style={styles.subjudul}>Komentar ({komentar.length})</Text>
      {komentar.length === 0 ? (
        <Text style={styles.teksRedup}>Belum ada komentar.</Text>
      ) : (
        komentar.map((item) => (
          <View key={item.id} style={styles.kartuKomentar}>
            <Text style={styles.namaKomentar}>{item.user.fullName}</Text>
            <Text style={styles.isiKomentar}>{item.body}</Text>
          </View>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  layar: {
    backgroundColor: WARNA.kartu,
  },
  isi: {
    padding: 20,
    paddingBottom: 32,
  },
  penulis: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: WARNA.latarGambar,
  },
  judul: {
    fontSize: 24,
    fontWeight: 'bold',
    color: WARNA.teks,
    lineHeight: 32,
    marginTop: 16,
  },
  daftarTag: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 12,
  },
  tag: {
    fontSize: 12,
    color: WARNA.utama,
    backgroundColor: WARNA.utamaMuda,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    overflow: 'hidden',
  },
  isiArtikel: {
    fontSize: 16,
    lineHeight: 26,
    color: WARNA.teks,
    marginTop: 16,
  },
  barisInfo: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    marginTop: 20,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: WARNA.garis,
  },
  info: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  teksInfo: {
    fontSize: 13,
    color: WARNA.teksRedup,
  },
  teksRedup: {
    fontSize: 14,
    color: WARNA.teksRedup,
  },
  subjudul: {
    fontSize: 18,
    fontWeight: 'bold',
    color: WARNA.teks,
    marginTop: 24,
    marginBottom: 8,
  },
  kartuKomentar: {
    backgroundColor: WARNA.latar,
    borderRadius: 12,
    padding: 12,
    marginTop: 8,
    gap: 4,
  },
  namaKomentar: {
    fontSize: 14,
    fontWeight: 'bold',
    color: WARNA.teks,
  },
  isiKomentar: {
    fontSize: 14,
    lineHeight: 20,
    color: WARNA.teksRedup,
  },
});
