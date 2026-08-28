import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import { CartProvider } from './context/CartContext';
import { theme } from './constants/theme';
import HomeScreen from './app/index';
import CategoriesScreen from './app/categories';
import SearchScreen from './app/search';
import CartScreen from './app/cart';
import ProfileScreen from './app/profile';
import ProductDetailsScreen from './app/product/[id]';
import CheckoutScreen from './app/checkout';
import OrderSuccessScreen from './app/order-success';
const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
function HomeTabs() {
    return (React.createElement(Tab.Navigator, { screenOptions: {
            headerShown: false,
            tabBarStyle: {
                backgroundColor: theme.colors.surface,
                borderTopColor: theme.colors.border,
                height: 70,
                paddingBottom: 10,
                paddingTop: 8,
            },
            tabBarLabelStyle: {
                fontSize: 11,
                fontWeight: '700',
            },
            tabBarActiveTintColor: theme.colors.primary,
            tabBarInactiveTintColor: theme.colors.mutedText,
        } },
            React.createElement(Tab.Screen, { name: "Home", component: HomeScreen, options: { tabBarLabel: 'Início' } }),
            React.createElement(Tab.Screen, { name: "Categories", component: CategoriesScreen, options: { tabBarLabel: 'Categorias' } }),
            React.createElement(Tab.Screen, { name: "Search", component: SearchScreen, options: { tabBarLabel: 'Buscar' } }),
            React.createElement(Tab.Screen, { name: "Cart", component: CartScreen, options: { tabBarLabel: 'Carrinho' } }),
            React.createElement(Tab.Screen, { name: "Profile", component: ProfileScreen, options: { tabBarLabel: 'Perfil' } })));
}
export default function App() {
    return (React.createElement(CartProvider, null,
        React.createElement(NavigationContainer, null,
            React.createElement(Stack.Navigator, { screenOptions: { headerShown: false } },
                React.createElement(Stack.Screen, { name: "HomeTabs", component: HomeTabs }),
                React.createElement(Stack.Screen, { name: "ProductDetails", component: ProductDetailsScreen }),
                React.createElement(Stack.Screen, { name: "Checkout", component: CheckoutScreen }),
                React.createElement(Stack.Screen, { name: "OrderSuccess", component: OrderSuccessScreen })))));
}
