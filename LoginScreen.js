// screens/LoginScreen.js
import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const LoginScreen = ({ navigation }) => {
  const [isim, setIsim] = useState('');
  const [soyisim, setSoyisim] = useState('');


  useEffect(() => {
    (async () => {
      try {
        const [[, sIsim], [, sSoyisim]] = await AsyncStorage.multiGet(['isim', 'soyisim']);
        if (sIsim && sSoyisim) {
          navigation.replace('Home');
        }
      } catch (e) {
        console.warn('AsyncStorage kontrol hatası:', e);
      }
    })();
  }, [navigation]);

  const handleLogin = async () => {
    const _isim = isim.trim();
    const _soyisim = soyisim.trim();

    if (!_isim || !_soyisim) {
      Alert.alert('Hata', 'Lütfen tüm alanları doldur!');
      return;
    }

    try {
      await AsyncStorage.multiSet([
        ['isim', _isim],
        ['soyisim', _soyisim],
      ]);

      Alert.alert('Başarılı', 'Kaydınız tamamlandı!');
      navigation.replace('Home');
    } catch (e) {
      Alert.alert('Hata', 'Kayıt sırasında bir sorun oluştu: ' + e.message);
    }
  };

  return (
    <View style={styles.container}>
      {/* Başlık */}
      <View style={styles.header}>
        <Text style={styles.title}>🏋️‍♂️ PR Hesaplama</Text>
        <Text style={styles.subtitle}>Başlamak için kaydol 👇</Text>
      </View>

      {/* Form */}
      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Adınız"
          value={isim}
          onChangeText={setIsim}
          placeholderTextColor="#aaa"
          autoCapitalize="words"
          returnKeyType="next"
        />

        <TextInput
          style={styles.input}
          placeholder="Soyadınız"
          value={soyisim}
          onChangeText={setSoyisim}
          placeholderTextColor="#aaa"
          autoCapitalize="words"
          returnKeyType="done"
          onSubmitEditing={handleLogin}
        />

        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Kayıt Ol</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#38bdf8',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#94a3b8',
    textAlign: 'center',
  },
  form: {
    width: '100%',
  },
  input: {
    width: '100%',
    backgroundColor: '#1e293b',
    padding: 15,
    borderRadius: 12,
    fontSize: 16,
    color: '#fff',
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#334155',
  },
  button: {
    backgroundColor: '#38bdf8',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#0f172a',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
