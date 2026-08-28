import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { CategoryCard } from '../components/CategoryCard';
import { EmptyState } from '../components/EmptyState';
import { ProductCard } from '../components/ProductCard';
import { categories } from '../data/categories';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { theme } from '../constants/theme';
export default function CategoriesScreen() {
    const navigation = useNavigation();
    const { addToCart } = useCart();
    const [selectedCategory, setSelectedCategory] = useState('house');
    const filteredProducts = useMemo(() => products.filter((product) => product.categoryId === selectedCategory), [selectedCategory]);
    const selectedLabel = categories.find((category) => category.id === selectedCategory)?.name ?? 'Categoria';
    return (React.createElement(View, { style: styles.screen },
        React.createElement(Text, { style: styles.title }, "Categorias"),
        React.createElement(View, { style: styles.categoryGrid }, categories.map((category) => (React.createElement(CategoryCard, { key: category.id, category: category, onPress: (categoryId) => setSelectedCategory(categoryId) })))),
        React.createElement(Text, { style: styles.sectionTitle }, selectedLabel),
        filteredProducts.length > 0 ? (React.createElement(ScrollView, { showsVerticalScrollIndicator: false, contentContainerStyle: styles.productsGrid }, filteredProducts.map((product) => (React.createElement(ProductCard, { key: product.id, product: product, onPress: (productId) => navigation.navigate('ProductDetails', { productId }), onAddToCart: (productToAdd) => addToCart(productToAdd) }))))) : (React.createElement(EmptyState, { title: "Nenhum produto nessa categoria", subtitle: "Tente outra sele\u00E7\u00E3o para continuar explorando." }))));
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
    categoryGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginBottom: 18,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '800',
        color: theme.colors.text,
        marginBottom: 14,
    },
    productsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        paddingBottom: 24,
    },
});
