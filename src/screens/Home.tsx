
import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { TabKey } from '../theme';

const PURPLE = '#8B2072';

type Props = {
  onNavigate: (tab: TabKey) => void;
  onOpenPage: (page: string) => void;
};

export default function Home({ onNavigate, onOpenPage }: Props) {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View>
          <Text style={styles.small}>Қош келдіңіз!</Text>
          <Text style={styles.greeting}>Студент 👋</Text>
        </View>

        <Pressable style={styles.bell} onPress={() => onOpenPage('notifications')}>
          <Feather name="bell" size={24} color={PURPLE} />
          <View style={styles.dot} />
        </Pressable>
      </View>

      <View style={styles.banner}>
        <Text style={styles.bannerSmall}>УНИВЕРСИТЕТ ҚОСЫМШАСЫ</Text>
        <Text style={styles.bannerTitle}>Білім алуға бір қадам жақын!</Text>
        <Text style={styles.bannerText}>
          Оқуға қажетті барлық ақпарат бір жерде.
        </Text>
        <Feather name="book-open" size={45} color="#FFF" style={styles.bannerIcon} />
      </View>

      <Text style={styles.sectionTitle}>Менің көрсеткіштерім</Text>

      <View style={styles.stats}>
        <Pressable style={styles.statCard} onPress={() => onNavigate('grades')}>
          <Feather name="award" size={23} color={PURPLE} />
          <Text style={styles.statValue}>GPA</Text>
          <Text style={styles.statLabel}>Бағалар бөлімі</Text>
        </Pressable>

        <Pressable style={styles.statCard} onPress={() => onOpenPage('attendance')}>
          <Feather name="check-circle" size={23} color="#269B68" />
          <Text style={styles.statValue}>92%</Text>
          <Text style={styles.statLabel}>Қатысу көрсеткіші</Text>
        </Pressable>
      </View>

      <View style={styles.sectionRow}>
        <Text style={styles.sectionTitle}>Бүгінгі сабақтар</Text>
        <Pressable onPress={() => onOpenPage('today')}>
          <Text style={styles.more}>Барлығы</Text>
        </Pressable>
      </View>

      <Pressable style={styles.lesson} onPress={() => onOpenPage('today')}>
        <View style={styles.iconBox}>
          <Feather name="calendar" size={24} color={PURPLE} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.itemTitle}>Бүгінгі сабақ кестесі</Text>
          <Text style={styles.itemText}>Сабақтарыңызды көру</Text>
        </View>
        <Feather name="chevron-right" size={22} color="#999" />
      </Pressable>

      <Text style={styles.sectionTitle}>Оқу бөлімдері</Text>

      <View style={styles.grid}>
        <Pressable style={styles.card} onPress={() => onOpenPage('courses')}>
          <View style={styles.iconBox}><Feather name="book" size={23} color={PURPLE} /></View>
          <Text style={styles.itemTitle}>Менің пәндерім</Text>
          <Text style={styles.itemText}>Пәндер тізімі</Text>
        </Pressable>

        <Pressable style={styles.card} onPress={() => onOpenPage('materials')}>
          <View style={styles.iconBox}><Feather name="folder" size={23} color={PURPLE} /></View>
          <Text style={styles.itemTitle}>Оқу материалдары</Text>
          <Text style={styles.itemText}>Дәрістер мен файлдар</Text>
        </Pressable>

        <Pressable style={styles.card} onPress={() => onNavigate('grades')}>
          <View style={styles.iconBox}><Feather name="award" size={23} color={PURPLE} /></View>
          <Text style={styles.itemTitle}>Менің бағаларым</Text>
          <Text style={styles.itemText}>Үлгерім көрсеткіші</Text>
        </Pressable>

        <Pressable style={styles.card} onPress={() => onOpenPage('attendance')}>
          <View style={styles.iconBox}><Feather name="check-circle" size={23} color={PURPLE} /></View>
          <Text style={styles.itemTitle}>Сабаққа қатысу</Text>
          <Text style={styles.itemText}>Қатысу тарихы</Text>
        </Pressable>

        <Pressable style={styles.card} onPress={() => onOpenPage('exams')}>
          <View style={styles.iconBox}><Feather name="clipboard" size={23} color={PURPLE} /></View>
          <Text style={styles.itemTitle}>Емтихан кестесі</Text>
          <Text style={styles.itemText}>Алдағы емтихандар</Text>
        </Pressable>

        <Pressable style={styles.card} onPress={() => onOpenPage('library')}>
          <View style={styles.iconBox}><Feather name="book-open" size={23} color={PURPLE} /></View>
          <Text style={styles.itemTitle}>Кітапхана</Text>
          <Text style={styles.itemText}>Электронды кітаптар</Text>
        </Pressable>

        <Pressable style={styles.card} onPress={() => onOpenPage('tuition')}>
          <View style={styles.iconBox}><Feather name="credit-card" size={23} color={PURPLE} /></View>
          <Text style={styles.itemTitle}>Оқу ақысы</Text>
          <Text style={styles.itemText}>Төлем ақпараты</Text>
        </Pressable>

        <Pressable style={styles.card} onPress={() => onOpenPage('documents')}>
          <View style={styles.iconBox}><Feather name="file-text" size={23} color={PURPLE} /></View>
          <Text style={styles.itemTitle}>Құжаттар</Text>
          <Text style={styles.itemText}>Анықтамалар мен өтініштер</Text>
        </Pressable>

        <Pressable style={styles.card} onPress={() => onOpenPage('campus')}>
          <View style={styles.iconBox}><Feather name="map" size={23} color={PURPLE} /></View>
          <Text style={styles.itemTitle}>Университет картасы</Text>
          <Text style={styles.itemText}>Корпустар мен кабинеттер</Text>
        </Pressable>

        <Pressable style={styles.card} onPress={() => onOpenPage('news')}>
          <View style={styles.iconBox}><Feather name="globe" size={23} color={PURPLE} /></View>
          <Text style={styles.itemTitle}>Жаңалықтар</Text>
          <Text style={styles.itemText}>Оқиғалар мен хабарлар</Text>
        </Pressable>

        <Pressable style={styles.card} onPress={() => onOpenPage('help')}>
          <View style={styles.iconBox}><Feather name="help-circle" size={23} color={PURPLE} /></View>
          <Text style={styles.itemTitle}>Байланыс және көмек</Text>
          <Text style={styles.itemText}>Сұрақтар мен ұсыныстар</Text>
        </Pressable>

        <Pressable style={styles.card} onPress={() => onOpenPage('notifications')}>
          <View style={styles.iconBox}><Feather name="bell" size={23} color={PURPLE} /></View>
          <Text style={styles.itemTitle}>Хабарландырулар</Text>
          <Text style={styles.itemText}>Жаңа хабарламалар</Text>
        </Pressable>
      </View>

      <Text style={styles.sectionTitle}>Жылдам өту</Text>

      <Pressable style={styles.quick} onPress={() => onNavigate('schedule')}>
        <Feather name="clock" size={22} color={PURPLE} />
        <Text style={styles.quickText}>Сабақ кестесі</Text>
        <Feather name="chevron-right" size={20} color="#999" />
      </Pressable>

      <Pressable style={styles.quick} onPress={() => onNavigate('profile')}>
        <Feather name="user" size={22} color={PURPLE} />
        <Text style={styles.quickText}>Менің профилім</Text>
        <Feather name="chevron-right" size={20} color="#999" />
      </Pressable>

      <View style={{ height: 110 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F7FA', paddingHorizontal: 20 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 55, marginBottom: 25 },
  small: { fontSize: 14, color: '#888' },
  greeting: { fontSize: 23, fontWeight: '700', color: '#222', marginTop: 5 },
  bell: { width: 48, height: 48, borderRadius: 15, backgroundColor: '#FFF', alignItems: 'center', justifyContent: 'center' },
  dot: { position: 'absolute', right: 11, top: 10, width: 8, height: 8, borderRadius: 5, backgroundColor: '#E74C3C' },
  banner: { backgroundColor: PURPLE, borderRadius: 22, padding: 22, marginBottom: 28, minHeight: 175 },
  bannerSmall: { color: '#EAD5E5', fontSize: 11, fontWeight: '700' },
  bannerTitle: { color: '#FFF', fontSize: 21, fontWeight: '700', marginTop: 15, width: '75%' },
  bannerText: { color: '#F2DFEC', fontSize: 12, marginTop: 10, width: '75%' },
  bannerIcon: { position: 'absolute', right: 20, top: 65 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#222', marginBottom: 15 },
  stats: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 25 },
  statCard: { width: '48%', backgroundColor: '#FFF', padding: 16, borderRadius: 16 },
  statValue: { color: '#222', fontSize: 22, fontWeight: '700', marginTop: 10 },
  statLabel: { color: '#888', fontSize: 11, marginTop: 4 },
  sectionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  more: { color: PURPLE, fontWeight: '600' },
  lesson: { backgroundColor: '#FFF', padding: 16, borderRadius: 17, flexDirection: 'row', alignItems: 'center', gap: 13, marginBottom: 27 },
  iconBox: { width: 45, height: 45, borderRadius: 13, backgroundColor: '#F5EAF2', alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
  itemTitle: { fontSize: 14, fontWeight: '700', color: '#222' },
  itemText: { fontSize: 11, color: '#888', marginTop: 5 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 25 },
  card: { width: '48%', backgroundColor: '#FFF', padding: 15, borderRadius: 17, marginBottom: 13, minHeight: 135 },
  quick: { backgroundColor: '#FFF', borderRadius: 15, padding: 17, marginBottom: 12, flexDirection: 'row', alignItems: 'center', gap: 13 },
  quickText: { flex: 1, color: '#333', fontSize: 14, fontWeight: '600' },
});
