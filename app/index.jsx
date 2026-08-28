import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Banner } from '../components/Banner';
import { CategoryCard } from '../components/CategoryCard';
import { NotificationCard } from '../components/NotificationCard';
import { ProductCard } from '../components/ProductCard';
import { SearchBar } from '../components/SearchBar';
import { BrandMark } from '../components/BrandMark';
import { categories } from '../data/categories';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { theme } from '../constants/theme';
export default function HomeScreen() {
    const navigation = useNavigation();
    const { itemCount, addToCart } = useCart();
    const [searchText, setSearchText] = useState('');
    const featuredProducts = useMemo(() => products.filter((product) => product.featured).slice(0, 6), []);
    const offerProducts = useMemo(() => products.filter((product) => product.isOffer).slice(0, 6), []);
    const newProducts = useMemo(() => products.filter((product) => product.isNew).slice(0, 6), []);
    const handleCategoryPress = (categoryId) => {
        navigation.navigate('HomeTabs', { screen: 'Categories', params: { categoryId } });
    };
    return (React.createElement(ScrollView, { style: styles.screen, showsVerticalScrollIndicator: false },
        React.createElement(View, { style: styles.header },
            React.createElement(View, { style: styles.brandRow },
                React.createElement(BrandMark, { compact: true }),
                React.createElement(View, null,
                React.createElement(Text, { style: styles.eyebrow }, "Shopping local"),
                React.createElement(Text, { style: styles.title }, "Shopping do Geminho"))),
            React.createElement(View, { style: styles.cartBadge },
                React.createElement(Text, { style: styles.cartIcon }, "\uD83D\uDED2"),
                itemCount > 0 ? React.createElement(Text, { style: styles.cartCount }, itemCount) : null)),
        React.createElement(View, { style: styles.searchWrap },
            React.createElement(SearchBar, { value: searchText, onChangeText: setSearchText })),
        React.createElement(Banner, { title: "OFERTAS DA SEMANA", subtitle: "Confira os melhores pre\u00E7os do m\u00EAs", image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=900&q=80", onPress: () => navigation.navigate('HomeTabs', { screen: 'Categories' }) }),
        React.createElement(NotificationCard, { title: "Shopping do Geminho", message: "Chegou estoque de panelas de press\u00E3o! Clique aqui e garanta a sua antes que acabe.", onPress: () => navigation.navigate('ProductDetails', { productId: 'panela-pressao-45l' }) }),
        React.createElement(View, { style: styles.sectionHeader },
            React.createElement(Text, { style: styles.sectionTitle }, "Categorias")),
        React.createElement(View, { style: styles.categoryGrid }, categories.map((category) => (React.createElement(CategoryCard, { key: category.id, category: category, onPress: handleCategoryPress })))),
        React.createElement(View, { style: styles.sectionHeader },
            React.createElement(Text, { style: styles.sectionTitle }, "Mais Vendidos")),
        React.createElement(ScrollView, { horizontal: true, showsHorizontalScrollIndicator: false, contentContainerStyle: styles.productList }, featuredProducts.map((product) => (React.createElement(ProductCard, { key: product.id, product: product, onPress: (productId) => navigation.navigate('ProductDetails', { productId }), onAddToCart: (productToAdd) => addToCart(productToAdd) })))),
        React.createElement(View, { style: styles.sectionHeader },
            React.createElement(Text, { style: styles.sectionTitle }, "Ofertas")),
        React.createElement(ScrollView, { horizontal: true, showsHorizontalScrollIndicator: false, contentContainerStyle: styles.productList }, offerProducts.map((product) => (React.createElement(ProductCard, { key: product.id, product: product, onPress: (productId) => navigation.navigate('ProductDetails', { productId }), onAddToCart: (productToAdd) => addToCart(productToAdd) })))),
        React.createElement(View, { style: styles.sectionHeader },
            React.createElement(Text, { style: styles.sectionTitle }, "Novidades")),
        React.createElement(ScrollView, { horizontal: true, showsHorizontalScrollIndicator: false, contentContainerStyle: styles.productList }, newProducts.map((product) => (React.createElement(ProductCard, { key: product.id, product: product, onPress: (productId) => navigation.navigate('ProductDetails', { productId }), onAddToCart: (productToAdd) => addToCart(productToAdd) }))))));
}
const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: theme.colors.background,
        paddingHorizontal: 16,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 18,
        marginBottom: 16,
    },
    brandRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
    eyebrow: {
        color: theme.colors.primary,
        fontWeight: '700',
        fontSize: 11,
        letterSpacing: 1,
        textTransform: 'uppercase',
    },
    title: {
        fontSize: 26,
        fontWeight: '800',
        color: theme.colors.text,
    },
    cartBadge: {
        position: 'relative',
        width: 46,
        height: 46,
        borderRadius: 14,
        backgroundColor: theme.colors.surface,
        alignItems: 'center',
        justifyContent: 'center',
        ...theme.shadows.card,
    },
    cartIcon: {
        fontSize: 22,
    },
    cartCount: {
        position: 'absolute',
        right: -4,
        top: -4,
        backgroundColor: theme.colors.danger,
        borderRadius: 999,
        minWidth: 20,
        height: 20,
        textAlign: 'center',
        color: theme.colors.white,
        fontWeight: '700',
        paddingTop: 2,
        fontSize: 11,
    },
    searchWrap: {
        marginBottom: 20,
    },
    sectionHeader: {
        marginTop: 18,
        marginBottom: 12,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '800',
        color: theme.colors.text,
    },
    categoryGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    productList: {
        paddingBottom: 12,
        paddingRight: 10,
    },
});
