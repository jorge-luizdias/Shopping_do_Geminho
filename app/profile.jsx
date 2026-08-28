import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { theme } from '../constants/theme';
const options = [
    'Meus pedidos',
    'Meus dados',
    'Endereços',
    'Favoritos',
    'Configurações',
];
export default function ProfileScreen() {
    const navigation = useNavigation();
    return (React.createElement(View, { style: styles.screen },
        React.createElement(Text, { style: styles.title }, "Minha Conta"),
        React.createElement(View, { style: styles.profileHeader },
            React.createElement(View, { style: styles.avatar },
                React.createElement(Text, { style: styles.avatarText }, "SG")),
            React.createElement(View, null,
                React.createElement(Text, { style: styles.userName }, "Shopping do Geminho"),
                React.createElement(Text, { style: styles.userSubtitle }, "Cliente"))),
        options.map((option) => (React.createElement(Pressable, { key: option, style: styles.option, onPress: () => option === 'Meus pedidos' ? navigation.navigate('Cart') : null },
            React.createElement(Text, { style: styles.optionText }, option),
            React.createElement(Text, { style: styles.chevron }, "\u203A"))))));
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
        marginBottom: 18,
    },
    profileHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: theme.colors.surface,
        borderRadius: theme.radius.lg,
        padding: 18,
        marginBottom: 18,
        ...theme.shadows.card,
    },
    avatar: {
        width: 52,
        height: 52,
        borderRadius: 26,
        backgroundColor: theme.colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    avatarText: {
        color: theme.colors.white,
        fontWeight: '800',
        fontSize: 18,
    },
    userName: {
        fontSize: 18,
        fontWeight: '700',
        color: theme.colors.text,
    },
    userSubtitle: {
        color: theme.colors.mutedText,
        fontSize: 13,
        marginTop: 2,
    },
    option: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: theme.colors.surface,
        borderRadius: theme.radius.md,
        paddingVertical: 16,
        paddingHorizontal: 18,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    optionText: {
        color: theme.colors.text,
        fontSize: 16,
        fontWeight: '600',
    },
    chevron: {
        color: theme.colors.mutedText,
        fontSize: 24,
    },
});
