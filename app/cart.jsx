import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Button } from '../components/Button';
import { CartItem } from '../components/CartItem';
import { EmptyState } from '../components/EmptyState';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../services/formatters';
import { theme } from '../constants/theme';
export default function CartScreen() {
    const navigation = useNavigation();
    const { items, subtotal, updateQuantity, removeFromCart } = useCart();
    if (items.length === 0) {
        return (React.createElement(View, { style: styles.screen },
            React.createElement(Text, { style: styles.title }, "Carrinho"),
            React.createElement(EmptyState, { title: "Seu carrinho est\u00E1 vazio", subtitle: "Adicione alguns produtos e eles aparecer\u00E3o aqui." })));
    }
    return (React.createElement(View, { style: styles.screen },
        React.createElement(Text, { style: styles.title }, "Carrinho"),
        React.createElement(ScrollView, { showsVerticalScrollIndicator: false, style: styles.itemsList }, items.map((item) => (React.createElement(CartItem, { key: item.productId, id: item.productId, name: item.name, price: item.price, image: item.image, quantity: item.quantity, onIncrease: (productId) => updateQuantity(productId, items.find((i) => i.productId === productId)?.quantity ?? 0 + 1), onDecrease: (productId) => updateQuantity(productId, (items.find((i) => i.productId === productId)?.quantity ?? 1) - 1), onRemove: (productId) => removeFromCart(productId) })))),
        React.createElement(View, { style: styles.summaryCard },
            React.createElement(View, { style: styles.summaryRow },
                React.createElement(Text, { style: styles.summaryLabel }, "Subtotal"),
                React.createElement(Text, { style: styles.summaryValue }, formatCurrency(subtotal))),
            React.createElement(Button, { title: "Ir para o checkout", onPress: () => navigation.navigate('Checkout') }))));
}
const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: theme.colors.background,
        paddingHorizontal: 16,
        paddingTop: 28,
    },
    title: {
        fontSize: 28,
        fontWeight: '800',
        color: theme.colors.text,
        marginBottom: 16,
    },
    itemsList: {
        flex: 1,
    },
    summaryCard: {
        backgroundColor: theme.colors.surface,
        borderRadius: theme.radius.lg,
        padding: 16,
        borderWidth: 1,
        borderColor: theme.colors.border,
        ...theme.shadows.card,
        marginBottom: 18,
    },
    summaryRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    summaryLabel: {
        color: theme.colors.mutedText,
        fontSize: 15,
    },
    summaryValue: {
        color: theme.colors.text,
        fontSize: 18,
        fontWeight: '800',
    },
});
