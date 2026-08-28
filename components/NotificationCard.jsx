import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { theme } from '../constants/theme';
export const NotificationCard = ({ title, message, onPress }) => (React.createElement(Pressable, { style: styles.card, onPress: onPress },
    React.createElement(View, { style: styles.dot }),
    React.createElement(View, { style: styles.textWrap },
        React.createElement(Text, { style: styles.title }, title),
        React.createElement(Text, { style: styles.message }, message))));
const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        backgroundColor: '#EEF7F3',
        borderRadius: theme.radius.md,
        padding: 14,
        marginBottom: 18,
        borderWidth: 1,
        borderColor: '#D8EFE5',
    },
    dot: {
        width: 10,
        height: 10,
        borderRadius: 999,
        backgroundColor: theme.colors.primary,
        marginTop: 6,
        marginRight: 10,
    },
    textWrap: {
        flex: 1,
    },
    title: {
        color: theme.colors.primary,
        fontWeight: '800',
        fontSize: 13,
        marginBottom: 4,
    },
    message: {
        color: theme.colors.text,
        fontSize: 14,
        lineHeight: 20,
    },
});
