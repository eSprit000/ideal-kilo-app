import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native';

const BenchPressScreen = () => {
  const [kilo, setKilo] = useState('');
  
  const [tekrar, setTekrar] = useState('');

  
  const [sonuc, setSonuc] = useState('');



  const prHesapla = () => {
    const agirlik = parseFloat(kilo);
    const rep = parseInt(tekrar);




        if (!agirlik || !rep) {
      setSonuc('⚠️ Lütfen geçerli sayı gir.');
      return; }




    const pr = agirlik * (1 + rep / 30);
    setSonuc(`💪 Tahmini PR: ${pr.toFixed(1)} kg`); };

  return (
    <View style={styles.container}>
      <Text style={styles.title}> Bench Press PR Hesaplama</Text>

      <TextInput
         placeholder="Kaç kg ile yaptın?"
        
         style={styles.input}
        keyboardType="numeric"
       
         value={kilo}
        onChangeText={setKilo}
        placeholderTextColor="silver"
      />

      <TextInput
        placeholder="Kaç tekrar yaptın?"
        style={styles.input}
        keyboardType="numeric"
        value={tekrar}
        onChangeText={setTekrar}
        placeholderTextColor="silver"
      />

      <TouchableOpacity style={styles.button} onPress={prHesapla}>
        <Text style={styles.buttonText}>PR Hesapla</Text>
      </TouchableOpacity>

      {sonuc !== '' && <Text style={styles.result}>{sonuc}</Text>}
    </View>
  );
};

export default  BenchPressScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    backgroundColor: '#f8f9fa',
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    marginBottom: 30,
    textAlign: 'center',
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 15,
    fontSize: 16,
    color: '#333',
    elevation: 2,
  },
  button: {
    backgroundColor: '#4e73df',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 3,
    marginTop: 5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  result: {
    marginTop: 25,
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#2e7d32',
  },
});
