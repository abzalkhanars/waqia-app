import React from 'react';
import { View, StyleSheet, Image } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParamList } from '@/navigation/types';
import { colors, spacing } from '@/theme';
import { AppText } from '@/components/AppText';
import { AppButton } from '@/components/AppButton';

const hero = require('../../../assets/splash.png');

type Props = NativeStackScreenProps<AuthStackParamList, 'Onboarding'>;

export const OnboardingScreen: React.FC<Props> = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Image source={hero} style={styles.hero} />
      <AppText weight="bold" size="xxl" style={{ textAlign: 'center', marginBottom: spacing.md }}>
        Qur'an Hifdh Coach
      </AppText>
      <AppText size="md" muted style={{ textAlign: 'center', marginBottom: spacing.xl }}>
        Guided memorization, adaptive testing, synced analytics, and a dedicated buddy to elevate your journey.
      </AppText>
      <AppButton label="Get Started" onPress={() => navigation.navigate('Auth')} />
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
  hero: {
    width: '100%',
    height: 280,
    resizeMode: 'contain',
    marginBottom: spacing.xl
  }
});
