// prStorage.js
import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'prs_v1';

// Tüm PR'ları getir (en yeni en üstte)
export async function getAllPRs() {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    const list = raw ? JSON.parse(raw) : [];
    return list.sort((a, b) => new Date(b.date) - new Date(a.date));
  } catch (e) {
    console.warn('getAllPRs error:', e);
    return [];
  }
}

// Yeni PR ekle
export async function addPR({ lift, weight, reps, date = new Date().toISOString() }) {
  if (!lift || !Number(weight) || !Number(reps)) {
    throw new Error('Geçersiz PR verisi');
  }
  const id = `${Date.now()}_${Math.random().toString(16).slice(2)}`;
  const newItem = {
    id,
    lift,                 // örn: 'Deadlift' | 'Squat' | 'BenchPress' | 'OHP'
    weight: Number(weight),
    reps: Number(reps),
    date,
  };

  const current = await getAllPRs();
  const updated = [newItem, ...current];
  await AsyncStorage.setItem(KEY, JSON.stringify(updated));
  return newItem;
}

// Belirli PR'ı sil
export async function deletePR(id) {
  const current = await getAllPRs();
  const updated = current.filter(item => item.id !== id);
  await AsyncStorage.setItem(KEY, JSON.stringify(updated));
  return updated;
}

// Hepsini temizle
export async function clearAllPRs() {
  await AsyncStorage.setItem(KEY, JSON.stringify([]));
}

// Harekete göre filtrele
export async function getPRsByLift(lift) {
  const all = await getAllPRs();
  return all.filter(x => x.lift === lift);
}
