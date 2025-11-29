import React from 'react';
import { Text, TextProps } from 'react-native';
import { colors, typography } from '@/theme';

interface Props extends TextProps {
  weight?: 'regular' | 'bold';
  size?: keyof typeof typography.sizes;
  muted?: boolean;
}

export const AppText: React.FC<Props> = ({
  children,
  weight = 'regular',
  size = 'md',
  muted = false,
  style,
  ...rest
}) => (
  <Text
    style={[
      {
        fontFamily: weight === 'bold' ? typography.family.bold : typography.family.primary,
        fontSize: typography.sizes[size],
        color: muted ? colors.textSecondary : colors.textPrimary
      },
      style
    ]}
    {...rest}
  >
    {children}
  </Text>
);
