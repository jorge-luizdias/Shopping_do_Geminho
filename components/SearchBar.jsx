import React from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { theme } from '../constants/theme';
export const SearchBar = ({ value, onChangeText, placeholder = 'O que você procura hoje?', }) => (React.createElement(View, { style: styles.container },
    React.createElement(TextInput, { value: value, onChangeText: onChangeText, placeholder: placeholder, placeholderTextColor: theme.colors.mutedText, style: styles.input, autoCapitalize: "none", autoCorrect: false })));
const styles = StyleSheet.create({
    container: {
        backgroundColor: theme.colors.surface,
        borderRadius: theme.radius.lg,
        borderWidth: 1,
        borderColor: theme.colors.border,
        paddingHorizontal: 16,
        paddingVertical: 4,
        ...theme.shadows.card,
    },
    input: {
        color: theme.colors.text,
        fontSize: 15,
        paddingVertical: 10,
    },
});
