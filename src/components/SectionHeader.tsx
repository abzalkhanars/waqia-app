import React from 'react';
import { View, ViewStyle } from 'react-native';
import { AppText } from './AppText';
import { colors } from '@/theme';

interface Props {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  style?: ViewStyle;
}

export const SectionHeader: React.FC<Props> = ({ title, subtitle, action, style }) => (
  <View style={[{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }, style]}>
    <View style={{ flex: 1 }}>
      <AppText weight="bold" size="lg">
        {title}
      </AppText>
      {subtitle ? (
        <AppText size="sm" muted>
          {subtitle}
        </AppText>
      ) : null}
    </View>
    {action}
  </View>
);
