import React, { useRef, useState } from 'react';
import {
  Dimensions,
  FlatList,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Platform,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';

const { width } = Dimensions.get('window');
const PURPLE = '#8B2072';

const slides = [
  {
    id: '1',
    title: 'Лучший способ обучения — это ваш путь к успеху!',
    description: 'Откройте новые возможности для обучения вместе с Superior University.',
    illustration: '🎓',
  },
  {
    id: '2',
    title: 'Расписание и оценки всегда под рукой',
    description: 'Следите за занятиями, посещаемостью и успеваемостью в одном приложении.',
    illustration: '📅',
  },
  {
    id: '3',
    title: 'Будьте в курсе жизни университета',
    description: 'Новости, объявления и важные уведомления — без лишних поисков.',
    illustration: '📣',
  },
];

type Props = {
  onFinish: () => void; // вызывается после "Начать" или "Пропустить"
};

export default function OnboardingScreen({ onFinish }: Props) {
  const listRef = useRef<FlatList>(null);
  const [index, setIndex] = useState(0);
  const isLast = index === slides.length - 1;

  const onScrollEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    setIndex(Math.round(e.nativeEvent.contentOffset.x / width));
  };

  const goNext = () => {
    if (isLast) {
      onFinish();
      return;
    }
    listRef.current?.scrollToIndex({ index: index + 1, animated: true });
  };

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        {!isLast && (
          <Pressable onPress={onFinish} hitSlop={12}>
            <Text style={styles.skip}>Пропустить</Text>
          </Pressable>
        )}
      </View>

      <FlatList
        ref={listRef}
        data={slides}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={onScrollEnd}
        renderItem={({ item }) => (
          <View style={styles.slide}>
            <View style={styles.illustrationBox}>
              <Text style={styles.illustration}>{item.illustration}</Text>
            </View>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.description}>{item.description}</Text>
          </View>
        )}
      />

      <View style={styles.footer}>
        <View style={styles.dots}>
          {slides.map((s, i) => (
            <View
              key={s.id}
              style={[styles.dot, i === index && styles.dotActive]}
            />
          ))}
        </View>

        <Pressable style={styles.button} onPress={goNext}>
          <Text style={styles.buttonText}>{isLast ? 'Начать' : 'Далее'}</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight ?? 24 : 54,
  },
  topBar: {
    height: 44,
    alignItems: 'flex-end',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  skip: {
    fontSize: 15,
    fontWeight: '600',
    color: PURPLE,
  },
  slide: {
    width,
    paddingHorizontal: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  illustrationBox: {
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: '#F6E8F2',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
  },
  illustration: {
    fontSize: 96,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1B1B1F',
    textAlign: 'center',
    lineHeight: 32,
    marginBottom: 14,
  },
  description: {
    fontSize: 15,
    color: '#6B6B76',
    textAlign: 'center',
    lineHeight: 22,
  },
  footer: {
    paddingHorizontal: 24,
    paddingBottom: 36,
    gap: 24,
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#E0CBDA',
  },
  dotActive: {
    width: 24,
    backgroundColor: PURPLE,
  },
  button: {
    height: 54,
    borderRadius: 16,
    backgroundColor: PURPLE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});
