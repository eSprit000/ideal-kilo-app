// DeadliftScreen.js
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { addPR } from './prStorage.js'; // <-- uzantı eklendi

export default function DeadliftScreen() {
  const navigation = useNavigation();
  const [weight, setWeight] = useState(''); // kg
  const [reps, setReps] = useState('');     // tekrar

  const handleSave = async () => {
    const w = Number(weight);
    const r = Number(reps);
    if (!w || !r) {
      Alert.alert('Hata', 'Lütfen ağırlık ve tekrar gir.');
      return;
    }
    try {
      await addPR({ lift: 'Deadlift', weight: w, reps: r });
      Alert.alert('Kaydedildi', 'PR listeye eklendi.');
      navigation.navigate('PRlarim'); // istersen kaldır
    } catch (e) {
      Alert.alert('Hata', e.message || 'Kaydedilemedi');
    }
  };

  return (
    <View style={styles.screen}>
      <Text style={styles.header}>Deadlift PR</Text>

      <TextInput
        style={styles.input}
        placeholder="Ağırlık (kg)"
        keyboardType="numeric"
        value={weight}
        onChangeText={setWeight}
      />

      <TextInput
        style={styles.input}
        placeholder="Tekrar (rep)"
        keyboardType="numeric"
        value={reps}
        onChangeText={setReps}
      />

      <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
        <Text style={styles.saveTxt}>PR Kaydet</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f2f2f2', padding: 16 },
  header: { fontSize: 24, fontWeight: '800', color: '#111827', marginBottom: 12 },
  input: {
    backgroundColor: '#fff', borderRadius: 12, padding: 14, fontSize: 16,
    borderWidth: 1, borderColor: '#e5e7eb', marginBottom: 10,
  },
  saveBtn: { backgroundColor: '#10B981', paddingVertical: 14, borderRadius: 12, alignItems: 'center', marginTop: 4 },
  saveTxt: { color: '#fff', fontWeight: '800', fontSize: 16 },
});
