// PRlarimScreen.js
import React, { useCallback, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getAllPRs, deletePR, clearAllPRs } from './prStorage.js'; // 🔥 uzantı eklendi

export default function PRlarimScreen() {
  const [prs, setPrs] = useState([]);
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    const data = await getAllPRs();
    setPrs(data);
    setLoading(false);
  }, []);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load])
  );

  const handleDelete = async (id) => {
    await deletePR(id);
    await load();
  };

  const handleClearAll = async () => {
    Alert.alert('Onay', 'Tüm PR kayıtlarını silmek istiyor musun?', [
      { text: 'Vazgeç', style: 'cancel' },
      { text: 'Sil', style: 'destructive', onPress: async () => { await clearAllPRs(); await load(); } },
    ]);
  };

  const renderItem = ({ item }) => {
    const dateStr = new Date(item.date).toLocaleString('tr-TR', { dateStyle: 'medium', timeStyle: 'short' });
    return (
      <View style={styles.card}>
        <View style={{ flex: 1 }}>
          <Text style={styles.lift}>{item.lift}</Text>
          <Text style={styles.meta}>{item.weight} kg × {item.reps} rep</Text>
          <Text style={styles.date}>{dateStr}</Text>
        </View>
        <TouchableOpacity onPress={() => handleDelete(item.id)} style={styles.deleteBtn}>
          <Text style={styles.deleteTxt}>Sil</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.screen}>
      <View style={styles.headerRow}>
        <Text style={styles.header}>PR’larım</Text>
        {prs.length > 0 && (
          <TouchableOpacity onPress={handleClearAll} style={styles.clearAllBtn}>
            <Text style={styles.clearAllTxt}>Tümünü Sil</Text>
          </TouchableOpacity>
        )}
      </View>

      {loading ? (
        <Text style={styles.info}>Yükleniyor…</Text>
      ) : prs.length === 0 ? (
        <Text style={styles.info}>Henüz PR kaydın yok. “PR Kaydet” ile ekle.</Text>
      ) : (
        <FlatList
          data={prs}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f2f2f2', padding: 16 },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 },
  header: { fontSize: 24, fontWeight: '800', color: '#111827' },
  clearAllBtn: { backgroundColor: '#ef4444', paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8 },
  clearAllTxt: { color: '#fff', fontWeight: '700' },
  info: { textAlign: 'center', color: '#6b7280', marginTop: 24 },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 14,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 6, elevation: 2,
  },
  lift: { fontSize: 18, fontWeight: '800', color: '#111827' },
  meta: { marginTop: 2, fontSize: 15, fontWeight: '600', color: '#1f2937' },
  date: { marginTop: 2, fontSize: 13, color: '#6b7280' },
  deleteBtn: { backgroundColor: '#e5e7eb', paddingVertical: 8, paddingHorizontal: 12, borderRadius: 10, marginLeft: 12 },
  deleteTxt: { color: '#111827', fontWeight: '700' },
});
