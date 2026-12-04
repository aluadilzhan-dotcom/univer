import { AppTextInput } from '../context/LanguageContext';
import React, { useState } from 'react';
import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useUser } from '../context/UserContext';
import { AppText, useLanguage } from '../context/LanguageContext';
import { colors, TOP_PADDING } from '../theme';

type Props = { onBack: () => void };

export default function StudentDetails({ onBack }: Props) {
  const { user, updateProfile, updatePassword } = useUser();
  const { language } = useLanguage();

  const [name, setName] = useState(user?.name ?? '');
  const [email, setEmail] = useState(user?.email ?? '');
  const [major, setMajor] = useState(user?.major ?? '');
  const [course, setCourse] = useState(String(user?.course ?? 1));
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');

  if (!user) return null;
  const ru = language === 'ru';

  const pickPhoto = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert(ru ? 'Нет доступа' : 'Рұқсат берілмеді',
        ru ? 'Разрешите доступ к галерее.' : 'Галереяға кіруге рұқсат беріңіз.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.85,
    });
    if (result.canceled || !result.assets?.[0]?.uri) return;
    const error = updateProfile({ avatarUri: result.assets[0].uri });
    if (error) Alert.alert(ru ? 'Ошибка' : 'Қате', error);
  };

  const saveProfile = () => {
    const parsedCourse = Number(course);
    if (!name.trim()) {
      Alert.alert(ru ? 'Ошибка' : 'Қате', ru ? 'Введите ФИО' : 'Аты-жөнін енгізіңіз');
      return;
    }
    if (!Number.isInteger(parsedCourse) || parsedCourse < 1 || parsedCourse > 4) {
      Alert.alert(ru ? 'Ошибка' : 'Қате', ru ? 'Курс должен быть от 1 до 4' : 'Курс 1 мен 4 аралығында болуы керек');
      return;
    }
    const error = updateProfile({ name: name.trim(), email: email.trim(), major: major.trim(), course: parsedCourse });
    Alert.alert(error ? (ru ? 'Ошибка' : 'Қате') : (ru ? 'Готово' : 'Дайын'),
      error ?? (ru ? 'Данные сохранены' : 'Деректер сақталды'));
  };

  const changePassword = () => {
    const error = updatePassword(oldPassword, newPassword);
    if (error) {
      Alert.alert(ru ? 'Ошибка' : 'Қате', error);
      return;
    }
    setOldPassword('');
    setNewPassword('');
    Alert.alert(ru ? 'Готово' : 'Дайын', ru ? 'Пароль изменён' : 'Құпиясөз өзгертілді');
  };

  const Field = ({ label, value, onChangeText, editable = true, keyboardType = 'default' as const, secureTextEntry = false }: any) => (
    <View style={styles.field}>
      <AppText style={styles.label}>{label}</AppText>
      <AppTextInput
        style={[styles.input, !editable && styles.readOnly]}
        value={value}
        onChangeText={onChangeText}
        editable={editable}
        keyboardType={keyboardType}
        autoCapitalize="none"
        secureTextEntry={secureTextEntry}
        placeholderTextColor={colors.muted}
      />
    </View>
  );

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled">
      <Pressable style={styles.back} onPress={onBack}>
        <Feather name="arrow-left" size={21} color={colors.primary} />
        <AppText style={styles.backText}>{ru ? 'Назад' : 'Артқа'}</AppText>
      </Pressable>

      <AppText style={styles.title}>{ru ? 'Данные студента' : 'Студент деректері'}</AppText>

      <View style={styles.photoSection}>
        {user.avatarUri
          ? <Image source={{ uri: user.avatarUri }} style={styles.photo} />
          : <View style={styles.photoPlaceholder}><Feather name="user" size={38} color="#fff" /></View>}
        <Pressable style={styles.photoButton} onPress={pickPhoto}>
          <Feather name="camera" size={17} color="#fff" />
          <AppText style={styles.photoButtonText}>{user.avatarUri ? (ru ? 'Изменить фото' : 'Фотоны өзгерту') : (ru ? 'Добавить фото' : 'Фото қою')}</AppText>
        </Pressable>
      </View>

      <View style={styles.card}>
        <Field label={ru ? 'ФИО' : 'Аты-жөні'} value={name} onChangeText={setName} />
        <Field label="Email" value={email} onChangeText={setEmail} keyboardType="email-address" />
        <Field label={ru ? 'Код студента' : 'Студент коды'} value={user.studentCode} editable={false} />
        <Field label={ru ? 'Факультет' : 'Факультет'} value={user.faculty} editable={false} />
        <Field label={ru ? 'Специальность' : 'Мамандығы'} value={major} onChangeText={setMajor} />
        <Field label={ru ? 'Курс обучения (1–4)' : 'Оқу курсы (1–4)'} value={course} onChangeText={setCourse} keyboardType="number-pad" />
        <Field label="GPA" value={user.gpa.toFixed(2)} editable={false} />
        <Pressable style={styles.primaryButton} onPress={saveProfile}>
          <AppText style={styles.primaryText}>{ru ? 'Сохранить данные' : 'Деректерді сақтау'}</AppText>
        </Pressable>
      </View>

      <View style={styles.card}>
        <AppText style={styles.sectionTitle}>{ru ? 'Изменить пароль' : 'Құпиясөзді өзгерту'}</AppText>
        <Field label={ru ? 'Старый пароль' : 'Ескі құпиясөз'} value={oldPassword} onChangeText={setOldPassword} secureTextEntry />
        <Field label={ru ? 'Новый пароль (минимум 6 символов)' : 'Жаңа құпиясөз (кемінде 6 таңба)'} value={newPassword} onChangeText={setNewPassword} secureTextEntry />
        <Pressable style={styles.primaryButton} onPress={changePassword}>
          <AppText style={styles.primaryText}>{ru ? 'Изменить пароль' : 'Құпиясөзді өзгерту'}</AppText>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { paddingTop: TOP_PADDING, paddingHorizontal: 20, paddingBottom: 50, gap: 18 },
  back: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  backText: { color: colors.primary, fontWeight: '600', fontSize: 15 },
  title: { fontSize: 25, fontWeight: '700', color: colors.ink },
  photoSection: { alignItems: 'center', gap: 12, paddingVertical: 8 },
  photo: { width: 112, height: 112, borderRadius: 56 },
  photoPlaceholder: { width: 112, height: 112, borderRadius: 56, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  photoButton: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: colors.primary, paddingHorizontal: 16, paddingVertical: 10, borderRadius: 12 },
  photoButtonText: { color: '#fff', fontWeight: '600' },
  card: { backgroundColor: colors.card, borderRadius: 20, borderWidth: 1, borderColor: colors.border, padding: 16, gap: 12 },
  field: { gap: 6 },
  label: { fontSize: 13, color: colors.muted, fontWeight: '600' },
  input: { minHeight: 46, borderWidth: 1, borderColor: colors.border, borderRadius: 11, paddingHorizontal: 12, color: colors.ink, backgroundColor: '#fff', fontSize: 15 },
  readOnly: { backgroundColor: '#F0F2F7', color: colors.muted },
  sectionTitle: { fontSize: 18, color: colors.ink, fontWeight: '700' },
  primaryButton: { minHeight: 48, backgroundColor: colors.primary, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginTop: 4 },
  primaryText: { color: '#fff', fontWeight: '700' },
});

