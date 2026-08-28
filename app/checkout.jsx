import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Button } from '../components/Button';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../services/formatters';
import { theme } from '../constants/theme';
const deliveryOptions = [
    { id: 'pickup', label: 'Retirar na Loja', price: 0, description: 'Grátis' },
    { id: 'delivery', label: 'Entrega em Venceslau', price: 12.9, description: 'Em até 48h' },
];
const paymentOptions = [
    { id: 'pix', label: 'PIX', discount: 0.05 },
    { id: 'card', label: 'Cartão de Crédito', discount: 0 },
    { id: 'cash', label: 'Pagar na Entrega', discount: 0 },
];
export default function CheckoutScreen() {
    const navigation = useNavigation();
    const { items, subtotal, clearCart } = useCart();
    const [deliveryType, setDeliveryType] = useState('pickup');
    const [paymentMethod, setPaymentMethod] = useState('pix');
    const selectedDelivery = useMemo(() => deliveryOptions.find((option) => option.id === deliveryType) ?? deliveryOptions[0], [deliveryType]);
    const selectedPayment = useMemo(() => paymentOptions.find((option) => option.id === paymentMethod) ?? paymentOptions[0], [paymentMethod]);
    const deliveryFee = selectedDelivery.price;
    const discount = subtotal * selectedPayment.discount;
    const total = subtotal + deliveryFee - discount;
    const handleFinishOrder = () => {
        const orderId = `#000${Math.floor(100 + Math.random() * 900)}`;
        clearCart();
        navigation.navigate('OrderSuccess', {
            orderId,
            total,
            paymentMethod: selectedPayment.label,
            deliveryType: selectedDelivery.label,
        });
    };
    return (React.createElement(ScrollView, { style: styles.screen, showsVerticalScrollIndicator: false },
        React.createElement(Text, { style: styles.title }, "Checkout"),
        React.createElement(View, { style: styles.card },
            React.createElement(Text, { style: styles.sectionTitle }, "Entrega"),
            deliveryOptions.map((option) => (React.createElement(Pressable, { key: option.id, style: [styles.optionRow, deliveryType === option.id && styles.optionSelected], onPress: () => setDeliveryType(option.id) },
                React.createElement(View, null,
                    React.createElement(Text, { style: styles.optionLabel }, option.label),
                    React.createElement(Text, { style: styles.optionDescription }, option.description)),
                React.createElement(Text, { style: styles.optionPrice }, option.price === 0 ? 'Grátis' : formatCurrency(option.price)))))),
        React.createElement(View, { style: styles.card },
            React.createElement(Text, { style: styles.sectionTitle }, "Pagamento"),
            paymentOptions.map((option) => (React.createElement(Pressable, { key: option.id, style: [styles.optionRow, paymentMethod === option.id && styles.optionSelected], onPress: () => setPaymentMethod(option.id) },
                React.createElement(Text, { style: styles.optionLabel }, option.label),
                option.discount > 0 ? React.createElement(Text, { style: styles.optionDiscount }, "5% de desconto") : null)))),
        React.createElement(View, { style: styles.summaryCard },
            React.createElement(Text, { style: styles.sectionTitle }, "Resumo"),
            React.createElement(View, { style: styles.row },
                React.createElement(Text, { style: styles.label }, "Subtotal"),
                React.createElement(Text, null, formatCurrency(subtotal))),
            React.createElement(View, { style: styles.row },
                React.createElement(Text, { style: styles.label }, "Entrega"),
                React.createElement(Text, null, formatCurrency(deliveryFee))),
            React.createElement(View, { style: styles.row },
                React.createElement(Text, { style: styles.label }, "Desconto"),
                React.createElement(Text, null,
                    "- ",
                    formatCurrency(discount))),
            React.createElement(View, { style: [styles.row, styles.totalRow] },
                React.createElement(Text, { style: styles.totalLabel }, "TOTAL"),
                React.createElement(Text, { style: styles.totalValue }, formatCurrency(total))),
            React.createElement(Button, { title: "FINALIZAR PEDIDO", onPress: handleFinishOrder }))));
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
    card: {
        backgroundColor: theme.colors.surface,
        borderRadius: theme.radius.lg,
        padding: 16,
        borderWidth: 1,
        borderColor: theme.colors.border,
        marginBottom: 16,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '800',
        color: theme.colors.text,
        marginBottom: 12,
    },
    optionRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#F4F7F9',
        borderRadius: 12,
        padding: 14,
        marginBottom: 8,
        borderWidth: 1,
        borderColor: 'transparent',
    },
    optionSelected: {
        borderColor: theme.colors.primary,
        backgroundColor: '#E8F7F1',
    },
    optionLabel: {
        color: theme.colors.text,
        fontWeight: '700',
        fontSize: 15,
    },
    optionDescription: {
        color: theme.colors.mutedText,
        fontSize: 12,
        marginTop: 2,
    },
    optionPrice: {
        color: theme.colors.text,
        fontWeight: '700',
    },
    optionDiscount: {
        color: theme.colors.primary,
        fontWeight: '700',
    },
    summaryCard: {
        backgroundColor: theme.colors.surface,
        borderRadius: theme.radius.lg,
        padding: 16,
        borderWidth: 1,
        borderColor: theme.colors.border,
        marginBottom: 24,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
    },
    label: {
        color: theme.colors.mutedText,
    },
    totalRow: {
        marginTop: 12,
        paddingTop: 12,
        borderTopWidth: 1,
        borderTopColor: theme.colors.border,
    },
    totalLabel: {
        fontWeight: '800',
        color: theme.colors.text,
    },
    totalValue: {
        fontWeight: '800',
        color: theme.colors.primary,
        fontSize: 20,
    },
});
