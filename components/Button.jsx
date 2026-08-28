import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { theme } from '../constants/theme';
export const Button = ({ title, onPress, variant = 'primary', disabled = false, }) => {
    const isSecondary = variant === 'secondary';
    const isOutline = variant === 'outline';
    return (React.createElement(Pressable, { onPress: onPress, disabled: disabled, style: [
            styles.button,
            isSecondary && styles.secondary,
            isOutline && styles.outline,
            disabled && styles.disabled,
        ] },
        React.createElement(Text, { style: [
                styles.text,
                isOutline && styles.outlineText,
                disabled && styles.disabledText,
            ] }, title)));
};
const styles = StyleSheet.create({
    button: {
        backgroundColor: theme.colors.primary,
        borderRadius: theme.radius.md,
        paddingVertical: 14,
        alignItems: 'center',
        justifyContent: 'center',
    },
    secondary: {
        backgroundColor: theme.colors.accent,
    },
    outline: {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: theme.colors.primary,
    },
    disabled: {
        opacity: 0.6,
    },
    text: {
        color: theme.colors.white,
        fontWeight: '700',
        fontSize: 15,
    },
    outlineText: {
        color: theme.colors.primary,
    },
    disabledText: {
        color: theme.colors.white,
    },
});
