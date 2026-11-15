
import React from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet, Alert } from 'react-native';
import { Feather } from '@expo/vector-icons';

const PURPLE = '#8B2072';

const documents = [
  { title: 'Оқу орнынан анықтама', description: 'Студент екеніңізді растайтын құжат', icon: 'file-text' },
  { title: 'Транскрипт', description: 'Оқу үлгерімі туралы мәлімет', icon: 'award' },
  { title: 'Оқу орнынан мінездеме', description: 'Студентке берілетін мінездеме', icon: 'clipboard' },
  { title: 'Өтініш беру', description: 'Әкімшілікке өтініш жолдау', icon: 'edit-3' },
];

export default function Documents({ onBack }: { onBack: () => void }) {
  const requestDocument = (title: string) => {
    Alert.alert(
      'Сұраныс жіберу',
      `"${title}" құжатына сұраныс демонстрациялық режимде көрсетіледі. Нақты өтінім жіберу жүйесі қосылмаған.`
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={onBack}>
          <Feather name="arrow-left" size={24} color="#222" />
        </Pressable>
        <Text style={styles.title}>Анықтамалар мен құжаттар</Text>
      </View>

      <Text style={styles.intro}>
        Қажетті құжатты таңдап, оған сұраныс бере аласыз.
      </Text>

      {documents.map((item, index) => (
        <View style={styles.card} key={index}>
          <View style={styles.icon}>
            <Feather name={item.icon as any} size={24} color={PURPLE} />
          </View>

          <View style={{ flex: 1 }}>
            <Text style={styles.name}>{item.title}</Text>
            <Text style={styles.description}>{item.description}</Text>
          </View>

          <Pressable
            style={styles.button}
            onPress={() => requestDocument(item.title)}
          >
            <Text style={styles.buttonText}>Сұраныс</Text>
          </Pressable>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F7FA', padding: 20 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 13, marginTop: 35, marginBottom: 25 },
  title: { fontSize: 20, fontWeight: '700', color: '#222', flex: 1 },
  intro: { color: '#777', fontSize: 14, lineHeight: 21, marginBottom: 22 },
  card: { backgroundColor: '#FFF', borderRadius: 17, padding: 15, marginBottom: 13, gap: 12 },
  icon: { width: 48, height: 48, borderRadius: 14, backgroundColor: '#F5EAF2', alignItems: 'center', justifyContent: 'center' },
  name: { fontSize: 14, fontWeight: '700', color: '#222' },
  description: { color: '#888', fontSize: 12, marginTop: 5, lineHeight: 18 },
  button: { backgroundColor: PURPLE, paddingVertical: 10, paddingHorizontal: 15, borderRadius: 10, alignSelf: 'flex-start' },
  buttonText: { color: '#FFF', fontSize: 12, fontWeight: '700' },
});
