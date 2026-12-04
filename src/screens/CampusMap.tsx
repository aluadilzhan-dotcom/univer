
import React from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet, Alert } from 'react-native';
import { Feather } from '@expo/vector-icons';

const PURPLE = '#8B2072';

const places = [
  { title: 'Бас корпус', detail: 'Әкімшілік және негізгі оқу аудиториялары', icon: 'home' },
  { title: 'Кітапхана', detail: 'Кітаптар мен оқу залдары', icon: 'book-open' },
  { title: 'Спорт кешені', detail: 'Спорт залдары мен жаттығу бөлмелері', icon: 'activity' },
  { title: 'Асхана', detail: 'Студенттерге арналған асхана', icon: 'coffee' },
  { title: 'Компьютерлік зертхана', detail: 'Компьютерлік сабақтарға арналған кабинет', icon: 'monitor' },
  { title: 'Оқу залы', detail: 'Өздік жұмысқа арналған тыныш орын', icon: 'book' },
];

export default function CampusMap({ onBack }: { onBack: () => void }) {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={onBack}>
          <Feather name="arrow-left" size={24} color="#222" />
        </Pressable>
        <Text style={styles.title}>Университет картасы</Text>
      </View>

      <Text style={styles.intro}>
        Университет аумағындағы негізгі орындарды таңдаңыз.
      </Text>

      <View style={styles.map}>
        <Text style={styles.mapTitle}>КАМПУС СЫЗБАСЫ</Text>
        <View style={styles.mapGrid}>
          {places.map((place, index) => (
            <Pressable
              key={index}
              style={styles.mapPlace}
              onPress={() => Alert.alert(place.title, place.detail)}
            >
              <Feather name={place.icon as any} size={25} color={PURPLE} />
              <Text style={styles.placeText}>{place.title}</Text>
            </Pressable>
          ))}
        </View>
      </View>

      <Text style={styles.heading}>Негізгі нысандар</Text>

      {places.map((place, index) => (
        <Pressable
          key={index}
          style={styles.card}
          onPress={() => Alert.alert(place.title, place.detail)}
        >
          <View style={styles.icon}>
            <Feather name={place.icon as any} size={22} color={PURPLE} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.placeName}>{place.title}</Text>
            <Text style={styles.detail}>{place.detail}</Text>
          </View>
          <Feather name="chevron-right" size={20} color="#999" />
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F7FA', padding: 20 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 15, marginTop: 35, marginBottom: 25 },
  title: { fontSize: 21, fontWeight: '700', color: '#222' },
  intro: { color: '#777', fontSize: 14, marginBottom: 18, lineHeight: 21 },
  map: { backgroundColor: '#EEEAF1', borderRadius: 20, padding: 16, marginBottom: 25 },
  mapTitle: { color: PURPLE, fontSize: 12, fontWeight: '700', textAlign: 'center', marginBottom: 15 },
  mapGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  mapPlace: { width: '48%', minHeight: 105, backgroundColor: '#FFF', borderRadius: 15, marginBottom: 10, alignItems: 'center', justifyContent: 'center', padding: 10 },
  placeText: { color: '#333', fontSize: 12, fontWeight: '600', textAlign: 'center', marginTop: 8 },
  heading: { color: '#222', fontSize: 18, fontWeight: '700', marginBottom: 15 },
  card: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, backgroundColor: '#FFF', borderRadius: 15, marginBottom: 11 },
  icon: { width: 44, height: 44, borderRadius: 13, backgroundColor: '#F5EAF2', alignItems: 'center', justifyContent: 'center' },
  placeName: { color: '#222', fontSize: 14, fontWeight: '700' },
  detail: { color: '#888', fontSize: 11, marginTop: 5 },
});
