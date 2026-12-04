
import React from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet, Alert } from 'react-native';
import { Feather } from '@expo/vector-icons';

const PURPLE = '#8B2072';

export default function Tuition({ onBack }: { onBack: () => void }) {
  const pay = () => {
    Alert.alert(
      'Төлем жасау',
      'Бұл демонстрациялық бет. Нақты төлем жүйесі әлі қосылған жоқ.'
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={onBack}>
          <Feather name="arrow-left" size={24} color="#222" />
        </Pressable>
        <Text style={styles.title}>Оқу ақысын төлеу</Text>
      </View>

      <View style={styles.balanceCard}>
        <Text style={styles.label}>Жалпы оқу ақысы</Text>
        <Text style={styles.amount}>500 000 ₸</Text>
        <View style={styles.line} />
        <View style={styles.balanceRow}>
          <Text style={styles.lightText}>Төленген сома</Text>
          <Text style={styles.paid}>300 000 ₸</Text>
        </View>
        <View style={styles.balanceRow}>
          <Text style={styles.lightText}>Қалған сома</Text>
          <Text style={styles.remaining}>200 000 ₸</Text>
        </View>
      </View>

      <Text style={styles.heading}>Төлем туралы</Text>

      <View style={styles.card}>
        <View style={styles.row}>
          <View style={styles.icon}>
            <Feather name="check-circle" size={22} color="#269B68" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.cardTitle}>Бірінші төлем</Text>
            <Text style={styles.info}>150 000 ₸ · Төленді</Text>
          </View>
          <Text style={styles.done}>Төленді</Text>
        </View>
      </View>

      <View style={styles.card}>
        <View style={styles.row}>
          <View style={styles.icon}>
            <Feather name="check-circle" size={22} color="#269B68" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.cardTitle}>Екінші төлем</Text>
            <Text style={styles.info}>150 000 ₸ · Төленді</Text>
          </View>
          <Text style={styles.done}>Төленді</Text>
        </View>
      </View>

      <View style={styles.card}>
        <View style={styles.row}>
          <View style={styles.icon}>
            <Feather name="clock" size={22} color="#D99A28" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.cardTitle}>Үшінші төлем</Text>
            <Text style={styles.info}>200 000 ₸ · Күтілуде</Text>
          </View>
          <Text style={styles.waiting}>Күтілуде</Text>
        </View>
      </View>

      <Pressable style={styles.button} onPress={pay}>
        <Feather name="credit-card" size={19} color="#FFF" />
        <Text style={styles.buttonText}>Төлем жасау</Text>
      </Pressable>

      <Text style={styles.note}>
        Ескерту: экрандағы сомалар тек үлгі ретінде берілген.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F7FA', padding: 20 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 15, marginTop: 35, marginBottom: 25 },
  title: { fontSize: 21, fontWeight: '700', color: '#222' },
  balanceCard: { backgroundColor: PURPLE, padding: 22, borderRadius: 20, marginBottom: 27 },
  label: { color: '#F0DDEA', fontSize: 14 },
  amount: { color: '#FFF', fontSize: 31, fontWeight: '700', marginTop: 8 },
  line: { height: 1, backgroundColor: '#FFFFFF55', marginVertical: 18 },
  balanceRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 9 },
  lightText: { color: '#F0DDEA', fontSize: 13 },
  paid: { color: '#B9F0D0', fontWeight: '700' },
  remaining: { color: '#FFF', fontWeight: '700' },
  heading: { fontSize: 18, color: '#222', fontWeight: '700', marginBottom: 14 },
  card: { backgroundColor: '#FFF', padding: 16, borderRadius: 16, marginBottom: 12 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  icon: { width: 43, height: 43, backgroundColor: '#F5EAF2', borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  cardTitle: { color: '#222', fontSize: 14, fontWeight: '700' },
  info: { color: '#888', fontSize: 12, marginTop: 5 },
  done: { color: '#269B68', fontSize: 11, fontWeight: '700' },
  waiting: { color: '#D99A28', fontSize: 11, fontWeight: '700' },
  button: { backgroundColor: PURPLE, borderRadius: 14, padding: 17, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 10, marginTop: 12 },
  buttonText: { color: '#FFF', fontWeight: '700', fontSize: 15 },
  note: { color: '#999', fontSize: 11, textAlign: 'center', marginVertical: 18 },
});
