// src/screens/DetailScreen.js
import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView, Pressable } from 'react-native';
import { getMotoById } from '../data/motosDB';

const DetailScreen = ({ route, navigation }) => {
    const { motoId } = route.params;
    const moto = getMotoById(motoId);

    if (!moto) {
        return (
            <View style={styles.container}>
                <Text style={styles.notFoundText}>Moto no encontrada</Text>
                <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
                    <Text style={styles.backButtonText}>Volver</Text>
                </Pressable>
            </View>
        );
    }

    let colorEstado = '#38BDF8';
    if (moto.estado === 'Vendida') colorEstado = '#EF4444';
    if (moto.estado === 'Reservada') colorEstado = '#F59E0B';

    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <Pressable onPress={() => navigation.goBack()}>
                    <Text style={styles.backArrow}>←</Text>
                </Pressable>
                <Text style={styles.headerTitle}>Detalle de la Moto</Text>
            </View>

            {moto.imagen ? (
                <Image source={{ uri: moto.imagen }} style={styles.image} />
            ) : (
                <View style={styles.noImage}>
                    <Text style={styles.noImageEmoji}>🏍️</Text>
                </View>
            )}

            <View style={styles.infoContainer}>
                <Text style={styles.nombre}>{moto.nombre}</Text>
                <Text style={styles.marca}>{moto.marca}</Text>

                <View style={styles.priceRow}>
                    <Text style={styles.precio}>USD {moto.precio.toLocaleString('es-CO')}</Text>
                    <View style={[styles.badge, { borderColor: colorEstado, backgroundColor: colorEstado + '22' }]}>
                        <Text style={[styles.badgeText, { color: colorEstado }]}>{moto.estado}</Text>
                    </View>
                </View>

                <Text style={styles.descLabel}>Descripción</Text>
                {moto.descripcion ? (
                    <Text style={styles.descText}>{moto.descripcion}</Text>
                ) : (
                    <Text style={styles.noDescText}>Sin descripción disponible</Text>
                )}
            </View>

            <Pressable style={styles.goBackButton} onPress={() => navigation.goBack()}>
                <Text style={styles.goBackButtonText}>Volver al catálogo</Text>
            </Pressable>
        </ScrollView>
    );
};

export default DetailScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0A0F1C',
    },
    header: {
        paddingTop: 50,
        paddingHorizontal: 20,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    backArrow: {
        fontSize: 22,
        color: '#38BDF8',
    },
    headerTitle: {
        fontSize: 19,
        color: '#38BDF8',
        fontWeight: 'bold',
    },
    image: {
        width: '100%',
        height: 250,
        resizeMode: 'cover',
    },
    noImage: {
        height: 250,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#111827',
    },
    noImageEmoji: {
        fontSize: 60,
    },
    infoContainer: {
        padding: 20,
    },
    nombre: {
        fontSize: 26,
        color: '#fff',
        fontWeight: 'bold',
        marginBottom: 4,
    },
    marca: {
        fontSize: 16,
        color: '#9CA3AF',
        marginBottom: 16,
    },
    priceRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    precio: {
        fontSize: 24,
        color: '#38BDF8',
        fontWeight: 'bold',
    },
    badge: {
        borderRadius: 20,
        borderWidth: 1,
        paddingHorizontal: 12,
        paddingVertical: 4,
    },
    badgeText: {
        fontWeight: 'bold',
        fontSize: 13,
    },
    descLabel: {
        color: '#9CA3AF',
        fontSize: 14,
        marginBottom: 6,
    },
    descText: {
        color: '#fff',
        fontSize: 15,
        lineHeight: 22,
    },
    noDescText: {
        color: '#9CA3AF',
    },
    notFoundText: {
        color: '#fff',
        fontSize: 18,
        textAlign: 'center',
        marginTop: 100,
    },
    backButton: {
        backgroundColor: '#38BDF8',
        borderRadius: 8,
        padding: 12,
        alignItems: 'center',
        marginHorizontal: 80,
        marginTop: 20,
    },
    backButtonText: {
        color: '#fff',
        fontWeight: 'bold',
    },
    goBackButton: {
        backgroundColor: '#111827',
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#1F2937',
        paddingVertical: 14,
        alignItems: 'center',
        margin: 20,
        marginTop: 10,
    },
    goBackButtonText: {
        color: '#fff',
        fontSize: 16,
    },
});
