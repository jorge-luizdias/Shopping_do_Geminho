import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { EmptyState } from '../components/EmptyState';
import { ProductCard } from '../components/ProductCard';
import { SearchBar } from '../components/SearchBar';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { theme } from '../constants/theme';
export default function SearchScreen() {
    const navigation = useNavigation();
    const { addToCart } = useCart();
    const [query, setQuery] = useState('');
    const filteredProducts = useMemo(() => {
        const normalizedQuery = query.trim().toLowerCase();
        if (!normalizedQuery) {
            return [];
        }
        return products.filter((product) => product.name.toLowerCase().includes(normalizedQuery));
    }, [query]);
    return (React.createElement(View, { style: styles.screen },
        React.createElement(Text, { style: styles.title }, "Buscar"),
        React.createElement(SearchBar, { value: query, onChangeText: setQuery, placeholder: "Buscar produtos..." }),
        !query ? (React.createElement(View, { style: styles.emptyWrap },
            React.createElement(EmptyState, { title: "Procure por produtos", subtitle: "Digite uma palavra como panela, brinquedo ou lumin\u00E1ria." }))) : filteredProducts.length > 0 ? (React.createElement(ScrollView, { showsVerticalScrollIndicator: false, contentContainerStyle: styles.resultsGrid }, filteredProducts.map((product) => (React.createElement(ProductCard, { key: product.id, product: product, onPress: (productId) => navigation.navigate('ProductDetails', { productId }), onAddToCart: (productToAdd) => addToCart(productToAdd) }))))) : (React.createElement(View, { style: styles.emptyWrap },
            React.createElement(EmptyState, { title: "Nenhum resultado encontrado", subtitle: "Tente outra busca ou explore as categorias." })))));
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
        marginBottom: 14,
    },
    emptyWrap: {
        marginTop: 18,
    },
    resultsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        paddingTop: 18,
        paddingBottom: 24,
    },
});
