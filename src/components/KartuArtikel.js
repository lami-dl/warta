import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { WARNA } from '@/constants/warna';

// Kartu untuk satu artikel. Data artikel dikirim lewat props `artikel`.
// `disukai` (true/false), `onTekan` (fungsi membuka detail), dan
// `onTekanDisukai` (fungsi) dikirim oleh Beranda.
export default function KartuArtikel({
  artikel,
  disukai,
  onTekan,
  onTekanDisukai,
}) {
  const populer = artikel.reactions.likes > 1000;
  const jumlahSuka = artikel.reactions.likes + (disukai ? 1 : 0);

  return (
    <Pressable style={styles.kartu} onPress={onTekan}>
      <View style={styles.kepala}>
        <Image
          source={{ uri: `https://dummyjson.com/icon/${artikel.userId}/64` }}
          style={styles.avatar}
        />
        {populer && (
          <View style={styles.lencana}>
            <Text style={styles.teksLencana}>Populer</Text>
          </View>
        )}
      </View>

      <Text style={styles.judul} numberOfLines={2}>
        {artikel.title}
      </Text>
      <Text style={styles.cuplikan} numberOfLines={3}>
        {artikel.body}
      </Text>

      <View style={styles.daftarTag}>
        {artikel.tags.map((tag) => (
          <Text key={tag} style={styles.tag}>
            #{tag}
          </Text>
        ))}
      </View>

      <View style={styles.barisInfo}>
        <Pressable style={styles.info} onPress={onTekanDisukai} hitSlop={8}>
          <Ionicons
            name={disukai ? 'heart' : 'heart-outline'}
            size={16}
            color={disukai ? WARNA.favorit : WARNA.teksRedup}
          />
          <Text style={styles.teksInfo}>{jumlahSuka}</Text>
        </Pressable>
        <View style={styles.info}>
          <Ionicons name="eye-outline" size={16} color={WARNA.teksRedup} />
          <Text style={styles.teksInfo}>{artikel.views}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  kartu: {
    backgroundColor: WARNA.kartu,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    gap: 8,
    boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.08)',
  },
  kepala: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: WARNA.latarGambar,
  },
  lencana: {
    backgroundColor: WARNA.utamaMuda,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  teksLencana: {
    fontSize: 11,
    fontWeight: 'bold',
    color: WARNA.utama,
  },
  judul: {
    fontSize: 16,
    fontWeight: 'bold',
    color: WARNA.teks,
    lineHeight: 22,
  },
  cuplikan: {
    fontSize: 13,
    color: WARNA.teksRedup,
    lineHeight: 19,
  },
  daftarTag: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  tag: {
    fontSize: 11,
    color: WARNA.utama,
    backgroundColor: WARNA.utamaMuda,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    overflow: 'hidden',
  },
  barisInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginTop: 4,
  },
  info: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  teksInfo: {
    fontSize: 12,
    color: WARNA.teksRedup,
  },
});
