import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { theme } from '../constants/theme';
import { Price } from './Price';
export const ProductCard = ({ product, onPress, onAddToCart }) => {
    const formattedPrice = product.promotionalPrice ? product.promotionalPrice : product.price;
    return (React.createElement(Pressable, { style: styles.card, onPress: () => onPress(product.id) },
        React.createElement(Image, { source: { uri: product.image }, style: styles.image }),
        product.isOffer ? React.createElement(View, { style: styles.badge },
            React.createElement(Text, { style: styles.badgeText }, "Oferta")) : null,
        product.isNew ? React.createElement(View, { style: [styles.badge, styles.newBadge] },
            React.createElement(Text, { style: styles.badgeText }, "Novo")) : null,
        React.createElement(View, { style: styles.content },
            React.createElement(Text, { style: styles.name, numberOfLines: 2 }, product.name),
            React.createElement(Price, { price: product.price, promotionalPrice: product.promotionalPrice, size: "medium" }),
            React.createElement(Pressable, { style: styles.addButton, onPress: () => onAddToCart(product) },
                React.createElement(Text, { style: styles.addText }, "Adicionar")))));
};
const styles = StyleSheet.create({
    card: {
        width: 190,
        backgroundColor: theme.colors.surface,
        borderRadius: theme.radius.lg,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: theme.colors.border,
        ...theme.shadows.card,
        marginRight: 14,
    },
    image: {
        width: '100%',
        height: 150,
        backgroundColor: '#EAF3F7',
    },
    badge: {
        position: 'absolute',
        top: 12,
        left: 12,
        backgroundColor: '#FFEFCC',
        paddingHorizontal: 8,
        paddingVertical: 5,
        borderRadius: 999,
    },
    newBadge: {
        backgroundColor: '#E4F7EC',
    },
    badgeText: {
        color: theme.colors.text,
        fontWeight: '700',
        fontSize: 10,
    },
    content: {
        padding: 12,
    },
    name: {
        color: theme.colors.text,
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 8,
        minHeight: 36,
    },
    addButton: {
        marginTop: 10,
        backgroundColor: theme.colors.primary,
        paddingVertical: 10,
        paddingHorizontal: 14,
        borderRadius: 10,
        alignItems: 'center',
    },
    addText: {
        color: theme.colors.white,
        fontWeight: '700',
        fontSize: 12,
    },
});
