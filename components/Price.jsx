import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { theme } from '../constants/theme';
import { formatCurrency } from '../services/formatters';
export const Price = ({ price, promotionalPrice, size = 'medium', style }) => {
    const isPromotional = typeof promotionalPrice === 'number';
    const priceText = formatCurrency(price);
    const promoText = formatCurrency(promotionalPrice ?? price);
    return (React.createElement(View, { style: [styles.row, style] }, isPromotional ? (React.createElement(React.Fragment, null,
        React.createElement(Text, { style: [styles.promotionalPrice, styles[size]] }, promoText),
        React.createElement(Text, { style: [styles.originalPrice, styles[size]] }, priceText))) : (React.createElement(Text, { style: [styles.price, styles[size]] }, priceText))));
};
const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 6,
    },
    price: {
        fontWeight: '700',
        color: theme.colors.text,
    },
    promotionalPrice: {
        fontWeight: '800',
        color: theme.colors.primary,
    },
    originalPrice: {
        fontWeight: '600',
        color: theme.colors.mutedText,
        textDecorationLine: 'line-through',
        fontSize: 12,
    },
    small: { fontSize: 12 },
    medium: { fontSize: 16 },
    large: { fontSize: 20 },
});
