import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Button } from '../components/Button';
import { formatCurrency } from '../services/formatters';
import { theme } from '../constants/theme';
export default function OrderSuccessScreen() {
    const route = useRoute();
    const navigation = useNavigation();
    const { orderId, total, paymentMethod, deliveryType } = route.params;
    return (React.createElement(View, { style: styles.screen },
        React.createElement(View, { style: styles.card },
            React.createElement(Text, { style: styles.badge }, "\u2713"),
            React.createElement(Text, { style: styles.title }, "Pedido realizado com sucesso!"),
            React.createElement(Text, { style: styles.orderId },
                "Pedido ",
                orderId),
            React.createElement(View, { style: styles.summary },
                React.createElement(Text, { style: styles.label }, "Total"),
                React.createElement(Text, { style: styles.value }, formatCurrency(total))),
            React.createElement(View, { style: styles.summary },
                React.createElement(Text, { style: styles.label }, "Forma de pagamento"),
                React.createElement(Text, { style: styles.value }, paymentMethod)),
            React.createElement(View, { style: styles.summary },
                React.createElement(Text, { style: styles.label }, "Tipo de entrega"),
                React.createElement(Text, { style: styles.value }, deliveryType)),
            React.createElement(View, { style: styles.summary },
                React.createElement(Text, { style: styles.label }, "Status"),
                React.createElement(Text, { style: styles.value }, "Pedido recebido")),
            React.createElement(Button, { title: "Voltar para a home", onPress: () => navigation.navigate('HomeTabs'), variant: "primary" }))));
}
const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: theme.colors.background,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    },
    card: {
        width: '100%',
        backgroundColor: theme.colors.surface,
        borderRadius: theme.radius.xl,
        padding: 24,
        borderWidth: 1,
        borderColor: theme.colors.border,
        ...theme.shadows.card,
    },
    badge: {
        width: 70,
        height: 70,
        borderRadius: 35,
        backgroundColor: '#E7F8F0',
        color: theme.colors.primary,
        fontSize: 34,
        fontWeight: '800',
        textAlign: 'center',
        lineHeight: 70,
        marginBottom: 18,
        alignSelf: 'center',
    },
    title: {
        fontSize: 26,
        fontWeight: '800',
        color: theme.colors.text,
        textAlign: 'center',
        marginBottom: 8,
    },
    orderId: {
        textAlign: 'center',
        color: theme.colors.mutedText,
        fontSize: 16,
        marginBottom: 20,
    },
    summary: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 14,
    },
    label: {
        color: theme.colors.mutedText,
    },
    value: {
        color: theme.colors.text,
        fontWeight: '700',
        maxWidth: '55%',
        textAlign: 'right',
    },
});
