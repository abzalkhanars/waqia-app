import React, { useState } from 'react';
import { View, StyleSheet, TextInput, Alert, Pressable } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParamList } from '@/navigation/types';
import { colors, spacing } from '@/theme';
import { AppText } from '@/components/AppText';
import { AppButton } from '@/components/AppButton';
import { supabase } from '@/services/supabase';
import { upsertProfile } from '@/services/profile';

const hints = {
  signIn: 'Введите email и пароль чтобы войти.',
  signUp: 'Создайте аккаунт — пароль сохраняется в Supabase.'
};

type Props = NativeStackScreenProps<AuthStackParamList, 'Auth'>;

export const AuthScreen: React.FC<Props> = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mode, setMode] = useState<'signIn' | 'signUp'>('signIn');
  const [loading, setLoading] = useState(false);

  const handleAuth = async () => {
    if (!email || !password) {
      Alert.alert('Введите данные', 'Email и пароль обязательны.');
      return;
    }
    setLoading(true);
    try {
      if (mode === 'signIn') {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      } else {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: undefined,
            data: { email }
          }
        });
        if (error) throw error;
        if (data.user) {
          await upsertProfile({
            id: data.user.id,
            email,
            username: email.split('@')[0]
          });
        }
        Alert.alert('Аккаунт создан', 'Можете войти с указанными данными.');
        setMode('signIn');
      }
    } catch (error: any) {
      Alert.alert('Ошибка', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <AppText weight="bold" size="xl" style={{ marginBottom: spacing.md }}>
        {mode === 'signIn' ? 'Вход' : 'Регистрация'}
      </AppText>
      <AppText muted style={{ marginBottom: spacing.lg }}>
        {mode === 'signIn' ? hints.signIn : hints.signUp}
      </AppText>
      <TextInput
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        placeholder="you@email.com"
        placeholderTextColor={colors.textSecondary}
        autoCapitalize="none"
        style={styles.input}
      />
      <TextInput
        value={password}
        onChangeText={setPassword}
        placeholder="Пароль"
        placeholderTextColor={colors.textSecondary}
        secureTextEntry
        style={styles.input}
      />
      <AppButton label={mode === 'signIn' ? 'Войти' : 'Создать аккаунт'} onPress={handleAuth} loading={loading} />
      <Pressable onPress={() => setMode((prev) => (prev === 'signIn' ? 'signUp' : 'signIn'))} style={{ marginTop: spacing.lg }}>
        <AppText muted>
          {mode === 'signIn' ? 'Нет аккаунта? Зарегистрируйтесь' : 'Уже есть аккаунт? Войти'}
        </AppText>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.xl,
    justifyContent: 'center'
  },
  input: {
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    color: colors.textPrimary,
    marginBottom: spacing.lg,
    backgroundColor: colors.card
  }
});
