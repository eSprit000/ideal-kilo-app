// HomeScreen.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const HomeScreen = () => {
  const navigation = useNavigation();

  const handleLogout = async () => {
    try {
      await AsyncStorage.multiRemove(['isim', 'soyisim']); // isim ve soyisim silinir
      Alert.alert('Bilgi', 'Çıkış yapıldı!');
      navigation.reset({
        index: 0,
        routes: [{ name: 'Login' }], // stack sıfırlanır, Login açılır
      });
    } catch (e) {
      Alert.alert('Hata', 'Çıkış yapılamadı: ' + e.message);
    }
  };

  return (
    <View style={styles.screen}>
      <View style={styles.centerBox}>
        <Text style={styles.header}>PR Hesaplama Uygulaması</Text>

        {/* PR’larım kartı - BURADA OLMALI */}
        <TouchableOpacity
          style={[styles.card, { backgroundColor: '#8B5CF6' }]}
          onPress={() => navigation.navigate('PRlarim')}
        >
          <Text style={styles.cardText}>PR’larım</Text>
          <Text style={styles.cardSubText}>Kayıtlı PR’lar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.card, { backgroundColor: '#FF6B6B' }]}
          onPress={() => navigation.navigate('Deadlift')}
        >
          <Text style={styles.cardText}>Deadlift</Text>
          <Text style={styles.cardSubText}>PR Hesapla</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.card, { backgroundColor: '#4ECDC4' }]}
          onPress={() => navigation.navigate('Squat')}
        >
          <Text style={styles.cardText}>Squat</Text>
          <Text style={styles.cardSubText}>PR Hesapla</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.card, { backgroundColor: '#FFD93D' }]}
          onPress={() => navigation.navigate('BenchPress')}
        >
          <Text style={styles.cardText}>Bench Press</Text>
          <Text style={styles.cardSubText}>PR Hesapla</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.card, { backgroundColor: '#1E90FF' }]}
          onPress={() => navigation.navigate('OhpScreen')}
        >
          <Text style={styles.cardText}>Overhead Press</Text>
          <Text style={styles.cardSubText}>PR Hesapla</Text>
        </TouchableOpacity>

        {/* Çıkış Yap Butonu */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Çıkış Yap</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f2f2f2' },
  centerBox: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 20, gap: 16 },
  header: { fontSize: 28, fontWeight: 'bold', color: '#333', textAlign: 'center', alignSelf: 'center', marginBottom: 20 },
  card: {
    width: '90%', maxWidth: 520, minWidth: 280, borderRadius: 16,
    paddingVertical: 24, paddingHorizontal: 20,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.2, shadowRadius: 4, elevation: 4,
    alignItems: 'center',
  },
  cardText: {
    fontSize: 22, fontWeight: '900', color: '#fff',
    textShadowColor: 'rgba(0, 0, 0, 0.6)', textShadowOffset: { width: 1, height: 1 }, textShadowRadius: 3,
  },
  cardSubText: {
    fontSize: 16, fontWeight: '600', color: '#fff',
    textShadowColor: 'rgba(0, 0, 0, 0.5)', textShadowOffset: { width: 1, height: 1 }, textShadowRadius: 2, marginTop: 6,
  },
  logoutButton: { marginTop: 30, backgroundColor: '#333', paddingVertical: 14, paddingHorizontal: 40, borderRadius: 12 },
  logoutText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
});
