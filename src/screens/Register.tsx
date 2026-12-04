import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { AuthHeader, Field, FormMessage, PrimaryButton } from '../components/Ui';
import { useUser } from '../context/UserContext';
import { colors, TOP_PADDING } from '../theme';
import { useLanguage } from '../context/LanguageContext';

type Props = {
  onBack: () => void; // "Кіру" бетіне оралу
};

export default function Register({ onBack }: Props) {
  const { register } = useUser();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const { language, setLanguage, t } = useLanguage();

  const submit = () => {
    if (name.trim().length < 2) return setError('Аты-жөніңізді енгізіңіз');
    if (!/\S+@\S+\.\S+/.test(email.trim())) return setError('Email дұрыс емес');
    if (password.length < 6) return setError('Құпиясөз кемінде 6 таңба болуы керек');
    if (password !== confirm) return setError('Құпиясөздер сәйкес келмейді');

    const err = register(name, email, password);
    if (err) setError(err);
    // сәтті болса, App автоматты түрде басты бетке өтеді
  };

  const clear = (setter: (t: string) => void) => (t: string) => {
    setter(t);
    setError('');
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.bg }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <AuthHeader title="Тіркелу" subtitle="Жаңа студент аккаунтын жасаңыз" />

        <Field
          label="Аты-жөні"
          icon="user"
          value={name}
          onChangeText={clear(setName)}
          placeholder="Аружан Серікқызы"
          autoCapitalize="words"
        />
        <Field
          label="Email"
          icon="mail"
          value={email}
          onChangeText={clear(setEmail)}
          placeholder="student@mail.com"
          keyboardType="email-address"
        />
        <Field
          label="Құпиясөз"
          icon="lock"
          value={password}
          onChangeText={clear(setPassword)}
          placeholder="Кемінде 6 таңба"
          secure
        />
        <Field
          label="Құпиясөзді қайталаңыз"
          icon="lock"
          value={confirm}
          onChangeText={clear(setConfirm)}
          placeholder="••••••••"
          secure
        />

        <FormMessage text={error} kind="error" />
        <PrimaryButton label="Тіркелу" onPress={submit} />

        <View style={{
         flexDirection: 'row',
         justifyContent: 'flex-end',
         gap: 12,
      }}>
         {(['kk', 'ru', 'en'] as const).map((lang) => (
           <Pressable
             key={lang}
              onPress={() => setLanguage(lang)}
              style={{
                padding: 9,
                borderRadius: 9,
                backgroundColor:
                  language === lang ? colors.primary : '#E6ECFF',
            }}
    >
           <Text style={{
             color: language === lang ? '#FFF' : colors.ink,
             fontWeight: '600',
            }}>
              {lang.toUpperCase()}
            </Text>
          </Pressable>
      ))}
    </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: TOP_PADDING + 8, paddingHorizontal: 24, paddingBottom: 40, gap: 16 },
  link: { fontSize: 14, fontWeight: '600', color: colors.primary },
  bottom: { flexDirection: 'row', justifyContent: 'center', gap: 6, marginTop: 8 },
  bottomText: { fontSize: 14, color: colors.muted },
});
