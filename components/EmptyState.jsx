import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { theme } from '../constants/theme';
export const EmptyState = ({ title, subtitle }) => (React.createElement(View, { style: styles.container },
    React.createElement(Text, { style: styles.title }, title),
    subtitle ? React.createElement(Text, { style: styles.subtitle }, subtitle) : null));
const styles = StyleSheet.create({
    container: {
        backgroundColor: theme.colors.surface,
        borderRadius: theme.radius.md,
        padding: 24,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    title: {
        color: theme.colors.text,
        fontSize: 18,
        fontWeight: '700',
        marginBottom: 6,
    },
    subtitle: {
        color: theme.colors.mutedText,
        textAlign: 'center',
        lineHeight: 20,
    },
});
