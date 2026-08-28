import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { theme } from '../constants/theme';
import { formatCurrency } from '../services/formatters';
export const CartItem = ({ id, name, price, image, quantity, onIncrease, onDecrease, onRemove, }) => (React.createElement(View, { style: styles.card },
    React.createElement(Image, { source: { uri: image }, style: styles.image }),
    React.createElement(View, { style: styles.content },
        React.createElement(Text, { style: styles.name, numberOfLines: 2 }, name),
        React.createElement(Text, { style: styles.price }, formatCurrency(price * quantity)),
        React.createElement(View, { style: styles.controls },
            React.createElement(View, { style: styles.stepper },
                React.createElement(Pressable, { style: styles.iconButton, onPress: () => onDecrease(id) },
                    React.createElement(Text, { style: styles.iconText }, "\u2212")),
                React.createElement(Text, { style: styles.quantity }, quantity),
                React.createElement(Pressable, { style: styles.iconButton, onPress: () => onIncrease(id) },
                    React.createElement(Text, { style: styles.iconText }, "+"))),
            React.createElement(Pressable, { onPress: () => onRemove(id) },
                React.createElement(Text, { style: styles.remove }, "Remover"))))));
const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        backgroundColor: theme.colors.surface,
        borderRadius: theme.radius.md,
        padding: 12,
        borderWidth: 1,
        borderColor: theme.colors.border,
        ...theme.shadows.card,
        marginBottom: 12,
    },
    image: {
        width: 88,
        height: 88,
        borderRadius: 12,
        backgroundColor: '#EAF3F7',
    },
    content: {
        flex: 1,
        marginLeft: 12,
    },
    name: {
        color: theme.colors.text,
        fontSize: 15,
        fontWeight: '600',
        marginBottom: 4,
    },
    price: {
        color: theme.colors.primary,
        fontSize: 16,
        fontWeight: '700',
        marginBottom: 10,
    },
    controls: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    stepper: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F3F6F9',
        borderRadius: 10,
        paddingHorizontal: 6,
    },
    iconButton: {
        width: 28,
        height: 28,
        alignItems: 'center',
        justifyContent: 'center',
    },
    iconText: {
        fontSize: 20,
        color: theme.colors.text,
        fontWeight: '700',
    },
    quantity: {
        minWidth: 22,
        textAlign: 'center',
        color: theme.colors.text,
        fontWeight: '700',
    },
    remove: {
        color: theme.colors.danger,
        fontWeight: '600',
    },
});
