import React from 'react';
import { View, ViewProps } from 'react-native';
import { colors, spacing } from '@/theme';

export const Card: React.FC<ViewProps> = ({ style, children, ...rest }) => (
  <View
    style={[
      {
        backgroundColor: colors.card,
        padding: spacing.lg,
        borderRadius: 18,
        borderWidth: 1,
        borderColor: colors.border,
        shadowColor: '#000',
        shadowOpacity: 0.2,
        shadowRadius: 12
      },
      style
    ]}
    {...rest}
  >
    {children}
  </View>
);
