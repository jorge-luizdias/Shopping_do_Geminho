import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { theme } from '../constants/theme';
export const CategoryCard = ({ category, onPress }) => (React.createElement(Pressable, { style: styles.card, onPress: () => onPress(category.id) },
    React.createElement(View, { style: styles.iconWrap },
        React.createElement(Text, { style: styles.icon }, category.icon)),
    React.createElement(Text, { style: styles.name }, category.name)));
const styles = StyleSheet.create({
    card: {
        width: '47%',
        backgroundColor: theme.colors.surface,
        borderRadius: theme.radius.md,
        padding: 16,
        marginBottom: 12,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: theme.colors.border,
        ...theme.shadows.card,
    },
    iconWrap: {
        width: 52,
        height: 52,
        borderRadius: 16,
        backgroundColor: '#EAF7F1',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 10,
    },
    icon: {
        fontSize: 24,
    },
    name: {
        textAlign: 'center',
        color: theme.colors.text,
        fontSize: 13,
        fontWeight: '600',
    },
});
