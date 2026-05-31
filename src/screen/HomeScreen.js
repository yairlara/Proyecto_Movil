// src/screens/HomeScreen.js
import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, Alert, FlatList, Image, Pressable, TextInput } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getMotos, cargarMotos } from '../data/motosDB';

const HomeScreen = ({ navigation }) => {
    const [motos, setMotos] = useState([]);
    const [busqueda, setBusqueda] = useState('');

    useFocusEffect(
        useCallback(() => {
            cargarMotos().then(() => {
                setMotos(getMotos());
            });
        }, [])
    );

    const motosFiltradas = motos.filter((m) =>
        m.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
        m.marca.toLowerCase().includes(busqueda.toLowerCase())
    );

    const handleCerrarSesion = () => {
        Alert.alert(
            'Cerrar sesión',
            '¿Seguro que deseas cerrar sesión?',
            [
                { text: 'Cancelar', style: 'cancel' },
                { text: 'Salir', style: 'destructive', onPress: () => navigation.navigate('Login') },
            ]
        );
    };

    const renderMoto = ({ item }) => (
        <View style={styles.card}>
            {item.imagen ? (
                <Image source={{ uri: item.imagen }} style={styles.cardImage} />
            ) : (
                <View style={styles.noImage}><Text style={styles.noImageText}>Sin imagen</Text></View>
            )}
            <View style={styles.cardBody}>
                <Text style={styles.cardNombre}>{item.nombre}</Text>
                <Text style={styles.cardPrecio}>USD {item.precio.toLocaleString('es-CO')}</Text>
                <Pressable
                    style={styles.btnDetail}
                    onPress={() => navigation.navigate('Detail', { motoId: item.id })}
                >
                    <Text style={styles.btnDetailText}>Ver Detalles</Text>
                </Pressable>
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>🏍️ MotoShop</Text>
                <Pressable onPress={handleCerrarSesion}>
                    <Text style={styles.logoutText}>Cerrar sesión</Text>
                </Pressable>
            </View>
            <Text style={styles.heading}>Concesionario de Motos</Text>
            <Text style={styles.subheading}>Las mejores motos al mejor precio</Text>
            <TextInput
                style={styles.searchInput}
                placeholder="Buscar por nombre o marca..."
                placeholderTextColor="#888"
                value={busqueda}
                onChangeText={setBusqueda}
            />
            <FlatList
                data={motosFiltradas}
                keyExtractor={(item) => String(item.id)}
                renderItem={renderMoto}
                contentContainerStyle={styles.list}
            />
        </View>
    );
};

export default HomeScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0A0F1C',
    },
    header: {
        paddingTop: 50,
        paddingHorizontal: 20,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    title: {
        fontSize: 22,
        color: '#38BDF8',
        fontWeight: 'bold',
    },
    logoutText: {
        color: '#EF4444',
        fontWeight: 'bold',
        fontSize: 14,
    },
    heading: {
        fontSize: 20,
        color: '#38BDF8',
        fontWeight: 'bold',
        textAlign: 'center',
        marginTop: 16,
    },
    subheading: {
        color: '#9CA3AF',
        textAlign: 'center',
        marginBottom: 10,
    },
    searchInput: {
        backgroundColor: '#111827',
        borderRadius: 10,
        padding: 12,
        color: '#fff',
        borderWidth: 1,
        borderColor: '#1F2937',
        marginHorizontal: 16,
        marginBottom: 10,
    },
    list: {
        padding: 16,
    },
    card: {
        backgroundColor: '#111827',
        borderRadius: 12,
        marginBottom: 20,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: '#1F2937',
    },
    cardImage: {
        height: 200,
        width: '100%',
        borderRadius: 10,
    },
    noImage: {
        height: 200,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#111827',
    },
    noImageText: {
        color: '#9CA3AF',
        fontSize: 14,
    },
    cardBody: {
        padding: 15,
    },
    cardNombre: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#fff',
    },
    cardPrecio: {
        color: '#38BDF8',
        fontSize: 16,
        fontWeight: 'bold',
        marginTop: 4,
    },
    btnDetail: {
        backgroundColor: '#38BDF8',
        borderRadius: 8,
        padding: 10,
        alignItems: 'center',
        marginTop: 8,
    },
    btnDetailText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 14,
    },
});
