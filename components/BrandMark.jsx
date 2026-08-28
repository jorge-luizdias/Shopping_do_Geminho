import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { theme } from '../constants/theme';

export const BrandMark = ({ compact = false }) => (
  <View style={[styles.mark, compact && styles.compact]}>
    <View style={styles.handle} />
    <Text style={[styles.text, compact && styles.compactText]}>SG</Text>
  </View>
);

const styles = StyleSheet.create({
  mark: {
    width: 48,
    height: 48,
    backgroundColor: theme.colors.primary,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 7,
  },
  compact: { width: 36, height: 36, paddingBottom: 5 },
  handle: {
    position: 'absolute',
    top: 7,
    width: 18,
    height: 11,
    borderWidth: 3,
    borderBottomWidth: 0,
    borderColor: theme.colors.black,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  text: { color: theme.colors.black, fontSize: 16, fontWeight: '900' },
  compactText: { fontSize: 12 },
});