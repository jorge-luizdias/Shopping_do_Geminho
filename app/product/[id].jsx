import React, { useMemo, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Button } from '../../components/Button';
import { Price } from '../../components/Price';
import { products } from '../../data/products';
import { useCart } from '../../context/CartContext';
import { theme } from '../../constants/theme';
export default function ProductDetailsScreen() {
    const navigation = useNavigation();
    const route = useRoute();
    const { addToCart } = useCart();
    const [quantity, setQuantity] = useState(1);
    const product = useMemo(() => products.find((item) => item.id === route.params?.productId), [route.params?.productId]);
    if (!product) {
        return (React.createElement(View, { style: styles.screen },
            React.createElement(Text, { style: styles.title }, "Produto n\u00E3o encontrado")));
    }
    return (React.createElement(ScrollView, { style: styles.screen, showsVerticalScrollIndicator: false },
        React.createElement(Image, { source: { uri: product.image }, style: styles.image }),
        React.createElement(View, { style: styles.content },
            React.createElement(Text, { style: styles.title }, product.name),
            React.createElement(Price, { price: product.price, promotionalPrice: product.promotionalPrice, size: "large" }),
            React.createElement(Text, { style: styles.description }, product.description),
            React.createElement(View, { style: styles.metaRow },
                React.createElement(Text, { style: styles.metaLabel }, "Estoque"),
                React.createElement(Text, { style: styles.metaValue },
                    product.stock,
                    " unidades dispon\u00EDveis")),
            React.createElement(View, { style: styles.quantityCard },
                React.createElement(Text, { style: styles.quantityLabel }, "Quantidade"),
                React.createElement(View, { style: styles.stepper },
                    React.createElement(Pressable, { onPress: () => setQuantity((current) => Math.max(1, current - 1)) }, React.createElement(Text, { style: styles.stepperButton }, "\u2212")),
                    React.createElement(Text, { style: styles.quantityValue }, quantity),
                    React.createElement(Pressable, { onPress: () => setQuantity((current) => Math.min(product.stock, current + 1)) }, React.createElement(Text, { style: styles.stepperButton }, "+")))),
            React.createElement(View, { style: styles.actions },
                React.createElement(Button, { title: "Adicionar ao Carrinho", onPress: () => {
                        for (let i = 0; i < quantity; i += 1) {
                            addToCart(product);
                        }
                        navigation.navigate('HomeTabs');
                    } }),
                React.createElement(Button, { title: "Comprar Agora", variant: "secondary", onPress: () => {
                        for (let i = 0; i < quantity; i += 1) {
                            addToCart(product);
                        }
                        navigation.navigate('Checkout');
                    } })))));
}
const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    image: {
        width: '100%',
        height: 320,
        backgroundColor: '#EAF3F7',
    },
    content: {
        padding: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: '800',
        color: theme.colors.text,
        marginBottom: 10,
    },
    description: {
        color: theme.colors.mutedText,
        fontSize: 15,
        lineHeight: 24,
        marginTop: 18,
        marginBottom: 18,
    },
    metaRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 14,
    },
    metaLabel: {
        color: theme.colors.mutedText,
        fontSize: 14,
    },
    metaValue: {
        color: theme.colors.text,
        fontSize: 15,
        fontWeight: '700',
    },
    quantityCard: {
        backgroundColor: theme.colors.surface,
        borderRadius: theme.radius.md,
        padding: 16,
        marginBottom: 18,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    quantityLabel: {
        color: theme.colors.mutedText,
        fontSize: 14,
        marginBottom: 12,
    },
    stepper: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#F3F6F9',
        borderRadius: 12,
        paddingHorizontal: 14,
        paddingVertical: 10,
    },
    stepperButton: {
        fontSize: 28,
        color: theme.colors.primary,
        fontWeight: '700',
    },
    quantityValue: {
        fontSize: 18,
        fontWeight: '800',
        color: theme.colors.text,
    },
    actions: {
        gap: 12,
    },
});
