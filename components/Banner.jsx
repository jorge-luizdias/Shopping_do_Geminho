import React from 'react';
import { ImageBackground, Pressable, StyleSheet, Text, View } from 'react-native';
import { theme } from '../constants/theme';
export const Banner = ({ title, subtitle, image, onPress }) => (React.createElement(Pressable, { style: styles.card, onPress: onPress },
    React.createElement(ImageBackground, { source: { uri: image }, style: styles.image, imageStyle: styles.imageStyle },
        React.createElement(View, { style: styles.overlay }),
        React.createElement(View, { style: styles.content },
            React.createElement(Text, { style: styles.title }, title),
            React.createElement(Text, { style: styles.subtitle }, subtitle)))));
const styles = StyleSheet.create({
    card: {
        height: 176,
        borderRadius: theme.radius.xl,
        overflow: 'hidden',
        marginBottom: 18,
        ...theme.shadows.card,
    },
    image: {
        flex: 1,
        justifyContent: 'flex-end',
    },
    imageStyle: {
        resizeMode: 'cover',
    },
    overlay: {
        ...StyleSheet.absoluteFill,
        backgroundColor: 'rgba(18, 34, 46, 0.35)',
    },
    content: {
        padding: 18,
        position: 'relative',
        zIndex: 1,
    },
    title: {
        color: theme.colors.white,
        fontSize: 24,
        fontWeight: '800',
        marginBottom: 4,
    },
    subtitle: {
        color: theme.colors.white,
        fontSize: 13,
        fontWeight: '600',
        opacity: 0.9,
    },
});
