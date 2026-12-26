import { useEffect, useState } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import KartuArtikel from '@/components/KartuArtikel';
import { LayarError, LayarMemuat } from '@/components/LayarStatus';
import TombolFilter from '@/components/TombolFilter';
import { WARNA } from '@/constants/warna';
import { ambilDaftarArtikel } from '@/lib/api';
import { muatDisukai, simpanDisukai } from '@/lib/disukai';

export default function Beranda() {
  const router = useRouter();
  const [daftarArtikel, setDaftarArtikel] = useState([]);
  const [memuat, setMemuat] = useState(true);
  const [pesanError, setPesanError] = useState('');
  const [disukai, setDisukai] = useState([]);
  const [kataKunci, setKataKunci] = useState('');
  const [hanyaDisukai, setHanyaDisukai] = useState(false);
  const [urutTerpopuler, setUrutTerpopuler] = useState(false);

  async function muatArtikel() {
    setMemuat(true);
    setPesanError('');
    try {
      const data = await ambilDaftarArtikel();
      setDaftarArtikel(data);
    } catch (error) {
      setPesanError(error.message);
    } finally {
      setMemuat(false);
    }
  }

  useEffect(() => {
    muatArtikel();
    muatDisukaiTersimpan();
  }, []);

  async function muatDisukaiTersimpan() {
    const tersimpan = await muatDisukai();
    setDisukai(tersimpan);
  }

  function ubahDisukai(id) {
    let disukaiBaru;
    if (disukai.includes(id)) {
      disukaiBaru = disukai.filter((idDisukai) => idDisukai !== id);
    } else {
      disukaiBaru = [...disukai, id];
    }
    setDisukai(disukaiBaru);
    simpanDisukai(disukaiBaru);
  }

  if (memuat) {
    return <LayarMemuat />;
  }

  if (pesanError) {
    return <LayarError pesan={pesanError} onCobaLagi={muatArtikel} />;
  }

  const kata = kataKunci.toLowerCase();
  const artikelTampil = daftarArtikel.filter((artikel) => {
    const cocokKataKunci =
      artikel.title.toLowerCase().includes(kata) ||
      artikel.tags.some((tag) => tag.includes(kata));
    const cocokDisukai = !hanyaDisukai || disukai.includes(artikel.id);
    return cocokKataKunci && cocokDisukai;
  });
  const artikelUrut = urutTerpopuler
    ? [...artikelTampil].sort((a, b) => b.views - a.views)
    : artikelTampil;

  return (
    <View style={styles.layar}>
      <View style={styles.kepala}>
        <Text style={styles.sapaan}>Selamat datang di Warta 👋</Text>
        <Text style={styles.judul}>Baca kabar terbaru hari ini</Text>

        <View style={styles.kotakCari}>
          <Ionicons name="search" size={20} color={WARNA.teksRedup} />
          <TextInput
            style={styles.inputCari}
            placeholder="Cari judul atau tag..."
            placeholderTextColor={WARNA.teksRedup}
            value={kataKunci}
            onChangeText={setKataKunci}
          />
          {kataKunci !== '' && (
            <Pressable onPress={() => setKataKunci('')} hitSlop={8}>
              <Ionicons
                name="close-circle"
                size={20}
                color={WARNA.teksRedup}
              />
            </Pressable>
          )}
        </View>

        <View style={styles.barisFilter}>
          <TombolFilter
            label="Semua"
            ikon="newspaper-outline"
            aktif={!hanyaDisukai}
            onTekan={() => setHanyaDisukai(false)}
          />
          <TombolFilter
            label={`Disukai (${disukai.length})`}
            ikon="heart"
            aktif={hanyaDisukai}
            onTekan={() => setHanyaDisukai(true)}
          />
        </View>

        <View style={styles.barisHasil}>
          <Text style={styles.jumlah}>
            {artikelTampil.length} artikel ditemukan
          </Text>
          <Pressable
            style={[
              styles.tombolUrut,
              urutTerpopuler && styles.tombolUrutAktif,
            ]}
            onPress={() => setUrutTerpopuler(!urutTerpopuler)}
          >
            <Ionicons
              name="trending-up"
              size={16}
              color={urutTerpopuler ? WARNA.kartu : WARNA.utama}
            />
            <Text
              style={[
                styles.teksUrut,
                urutTerpopuler && styles.teksUrutAktif,
              ]}
            >
              Terpopuler
            </Text>
          </Pressable>
        </View>
      </View>

      <FlatList
        data={artikelUrut}
        keyExtractor={(artikel) => artikel.id.toString()}
        contentContainerStyle={styles.isiDaftar}
        renderItem={({ item }) => (
          <KartuArtikel
            artikel={item}
            disukai={disukai.includes(item.id)}
            onTekan={() => router.push(`/artikel/${item.id}`)}
            onTekanDisukai={() => ubahDisukai(item.id)}
          />
        )}
        ListEmptyComponent={
          hanyaDisukai && disukai.length === 0 ? (
            <View style={styles.kosong}>
              <Ionicons name="heart-outline" size={56} color={WARNA.garis} />
              <Text style={styles.judulKosong}>Belum ada artikel disukai</Text>
              <Text style={styles.teksKosong}>
                Tekan ikon hati pada artikel untuk menyimpannya di sini.
              </Text>
            </View>
          ) : (
            <View style={styles.kosong}>
              <Ionicons name="search-outline" size={56} color={WARNA.garis} />
              <Text style={styles.judulKosong}>Artikel tidak ditemukan</Text>
              <Text style={styles.teksKosong}>
                Coba kata kunci lain, misalnya "history" atau "crime".
              </Text>
            </View>
          )
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  layar: {
    flex: 1,
  },
  kepala: {
    paddingHorizontal: 16,
    paddingTop: 16,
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
  kotakCari: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: WARNA.kartu,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: WARNA.garis,
    paddingHorizontal: 12,
  },
  inputCari: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 15,
    color: WARNA.teks,
  },
  barisFilter: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 12,
  },
  barisHasil: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
    marginBottom: 12,
  },
  jumlah: {
    fontSize: 13,
    color: WARNA.teksRedup,
  },
  tombolUrut: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: WARNA.utamaMuda,
  },
  tombolUrutAktif: {
    backgroundColor: WARNA.utama,
  },
  teksUrut: {
    fontSize: 12,
    fontWeight: 'bold',
    color: WARNA.utama,
  },
  teksUrutAktif: {
    color: WARNA.kartu,
  },
  isiDaftar: {
    paddingHorizontal: 16,
  },
  kosong: {
    alignItems: 'center',
    paddingTop: 48,
    paddingHorizontal: 32,
  },
  judulKosong: {
    fontSize: 16,
    fontWeight: 'bold',
    color: WARNA.teks,
    marginTop: 12,
  },
  teksKosong: {
    fontSize: 14,
    color: WARNA.teksRedup,
    textAlign: 'center',
    marginTop: 4,
  },
});
