import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import { colors, spacing } from '@/theme';
import { AppText } from './AppText';

interface Props {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  loading?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}

export const AppButton: React.FC<Props> = ({
  label,
  onPress,
  variant = 'primary',
  loading = false,
  disabled = false,
  style
}) => {
  const background =
    variant === 'primary'
      ? colors.accent
      : variant === 'secondary'
      ? colors.card
      : 'transparent';
  const textColor = variant === 'primary' ? colors.background : colors.textPrimary;

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={[styles.button, { backgroundColor: background, opacity: disabled ? 0.5 : 1 }, style]}
    >
      {loading ? <ActivityIndicator color={textColor} /> : <AppText weight="bold" style={{ color: textColor }}>{label}</AppText>}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: 14,
    paddingVertical: spacing.md,
    alignItems: 'center',
    justifyContent: 'center'
  }
});
