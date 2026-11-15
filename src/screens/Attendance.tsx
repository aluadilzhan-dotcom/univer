
import React from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';

const PURPLE = '#8B2072';

const attendance = [
  { subject: 'Деректер қоры', date: '16 қараша', status: 'Қатысты', present: true },
  { subject: 'Бағдарламалау', date: '15 қараша', status: 'Қатыспады', present: false },
  { subject: 'Ағылшын тілі', date: '14 қараша', status: 'Қатысты', present: true },
  { subject: 'Математика', date: '13 қараша', status: 'Қатысты', present: true },
];

export default function Attendance({ onBack }: { onBack: () => void }) {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={onBack}>
          <Feather name="arrow-left" size={24} color="#222" />
        </Pressable>
        <Text style={styles.title}>Сабаққа қатысу</Text>
      </View>

      <View style={styles.summary}>
        <Text style={styles.percent}>92%</Text>
        <Text style={styles.summaryText}>Жалпы қатысу көрсеткіші</Text>
        <View style={styles.progressBg}>
          <View style={styles.progressFill} />
        </View>
      </View>

      <Text style={styles.heading}>Сабаққа қатысу тарихы</Text>

      {attendance.map((item, index) => (
        <View style={styles.card} key={index}>
          <View style={styles.icon}>
            <Feather
              name={item.present ? 'check-circle' : 'x-circle'}
              size={23}
              color={item.present ? '#269B68' : '#E15B5B'}
            />
          </View>

          <View style={{ flex: 1 }}>
            <Text style={styles.subject}>{item.subject}</Text>
            <Text style={styles.date}>{item.date}</Text>
          </View>

          <Text style={[
            styles.status,
            { color: item.present ? '#269B68' : '#E15B5B' }
          ]}>
            {item.status}
          </Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F7FA', padding: 20 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 15, marginTop: 35, marginBottom: 25 },
  title: { fontSize: 22, fontWeight: '700', color: '#222' },
  summary: { backgroundColor: PURPLE, padding: 23, borderRadius: 20, marginBottom: 28 },
  percent: { color: '#FFF', fontSize: 36, fontWeight: '700' },
  summaryText: { color: '#F3E5EF', marginTop: 5 },
  progressBg: { height: 9, backgroundColor: '#FFFFFF55', borderRadius: 10, marginTop: 18, overflow: 'hidden' },
  progressFill: { width: '92%', height: 9, backgroundColor: '#FFF', borderRadius: 10 },
  heading: { fontSize: 18, fontWeight: '700', marginBottom: 15, color: '#222' },
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF', padding: 16, borderRadius: 16, marginBottom: 12, gap: 12 },
  icon: { width: 43, height: 43, backgroundColor: '#F5EAF2', borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  subject: { fontSize: 15, fontWeight: '700', color: '#222' },
  date: { fontSize: 12, color: '#999', marginTop: 5 },
  status: { fontSize: 12, fontWeight: '600' },
});
