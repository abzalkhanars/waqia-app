import React from 'react';
import { Image, View, StyleSheet } from 'react-native';
import { colors } from '@/theme';
import { AppText } from './AppText';

interface Props {
  uri?: string;
  size?: number;
  fallback?: string;
}

export const Avatar: React.FC<Props> = ({ uri, size = 64, fallback }) => {
  if (uri) {
    return <Image source={{ uri }} style={{ width: size, height: size, borderRadius: size / 2 }} />;
  }
  return (
    <View style={[styles.container, { width: size, height: size, borderRadius: size / 2 }]}> 
      <AppText weight="bold" size="lg">
        {fallback?.slice(0, 2).toUpperCase() ?? 'QP'}
      </AppText>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center'
  }
});
