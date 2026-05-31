// src/screens/AdminScreen.js
import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, Button, StyleSheet, Alert, FlatList, Image, Pressable } from 'react-native';
import { getMotos, deleteMoto, cargarMotos } from '../data/motosDB';
import { useFocusEffect } from '@react-navigation/native';

const AdminScreen = ({ navigation }) => {
    const [motos, setMotos] = useState([]);

    useEffect(() => {
        cargarMotos().then(() => {
            setMotos(getMotos());
        });
    }, []);

    useFocusEffect(
        useCallback(() => {
            cargarMotos().then(() => {
                setMotos(getMotos());
            });
        }, [])
    );

    const recargar = () => {
        cargarMotos().then(() => {
            setMotos(getMotos());
        });
    };

    const handleLogout = () => {
        Alert.alert(
            'Cerrar sesión',
            '¿Seguro que deseas cerrar sesión?',
            [
                { text: 'Cancelar', style: 'cancel' },
                { text: 'Salir', style: 'destructive', onPress: () => navigation.navigate('Login') },
            ]
        );
    };

    const handleEliminar = (id, nombre) => {
        Alert.alert(
            'Eliminar moto',
            `¿Seguro que deseas eliminar "${nombre}"?`,
            [
                { text: 'Cancelar', style: 'cancel' },
                {
                    text: 'Eliminar',
                    onPress: async () => { await deleteMoto(id); recargar(); },
                },
            ]
        );
    };

    const renderMoto = (item) => (
        <View style={styles.card}>
            {item.imagen ? (
                <Image source={{ uri: item.imagen }} style={styles.cardImage} />
            ) : (
                <View style={styles.noImage}><Text style={styles.noImageText}>Sin imagen</Text></View>
            )}
            <View style={styles.cardBody}>
                <View style={styles.cardHeader}>
                    <Text style={styles.cardNombre}>{item.nombre}</Text>
                    <View style={[styles.badge, {
                        backgroundColor:
                            item.estado === 'Disponible' ? '#38BDF8' :
                            item.estado === 'Vendida' ? '#6B7280' : '#F59E0B'
                    }]}>
                        <Text style={styles.badgeText}>{item.estado}</Text>
                    </View>
                </View>
                <Text style={styles.cardMarca}>{item.marca}</Text>
                <Text style={styles.cardPrecio}>USD {item.precio.toLocaleString('es-CO')}</Text>
                <View style={styles.cardActions}>
                    <Pressable
                        style={styles.btnEdit}
                        onPress={() => navigation.navigate('EditMoto', { motoId: item.id })}
                    >
                        <Text style={styles.btnEditText}>✏️ Editar</Text>
                    </Pressable>
                    <Pressable
                        style={styles.btnDelete}
                        onPress={() => handleEliminar(item.id, item.nombre)}
                    >
                        <Text style={styles.btnDeleteText}>🗑️ Eliminar</Text>
                    </Pressable>
                </View>
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>🏍️  Gestión de Motos</Text>
                <Pressable onPress={handleLogout}>
                    <Text style={styles.logoutText}>Cerrar sesión</Text>
                </Pressable>
            </View>
            <View style={styles.addButtonContainer}>
                <Button title="+ Agregar Moto" color="#38BDF8" onPress={() => navigation.navigate('AddMoto')} />
            </View>
            <FlatList
                data={motos}
                keyExtractor={(item) => String(item.id)}
                renderItem={({ item }) => renderMoto(item)}
                contentContainerStyle={styles.list}
            />
        </View>
    );
};

export default AdminScreen

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0A0F1C',
    },
    header: {
        paddingTop: 50,
        paddingBottom: 10,
        paddingHorizontal: 20,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    title: {
        fontSize: 24,
        color: '#38BDF8',
        fontWeight: 'bold',
    },
    logoutText: {
        color: '#EF4444',
        fontWeight: 'bold',
        fontSize: 14,
    },
    addButtonContainer: {
        marginHorizontal: 20,
        marginVertical: 10,
        borderRadius: 10,
        overflow: 'hidden',
    },
    list: {
        padding: 20,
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
        height: 160,
        width: '100%',
    },
    noImage: {
        height: 160,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#1F2937',
    },
    noImageText: {
        color: '#6B7280',
        fontSize: 14,
    },
    cardBody: {
        padding: 15,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 5,
    },
    cardNombre: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#fff',
        flex: 1,
    },
    badge: {
        paddingHorizontal: 10,
        paddingVertical: 3,
        borderRadius: 8,
    },
    badgeText: {
        color: '#fff',
        fontSize: 12,
        fontWeight: 'bold',
    },
    cardMarca: {
        color: '#9CA3AF',
        fontSize: 14,
        marginBottom: 5,
    },
    cardPrecio: {
        color: '#38BDF8',
        fontSize: 18,
        fontWeight: 'bold',
    },
    cardActions: {
        flexDirection: 'row',
        marginTop: 12,
        gap: 10,
    },
    btnEdit: {
        flex: 1,
        paddingVertical: 8,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#38BDF8',
        alignItems: 'center',
    },
    btnEditText: {
        color: '#38BDF8',
        fontWeight: 'bold',
    },
    btnDelete: {
        flex: 1,
        paddingVertical: 8,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#EF4444',
        alignItems: 'center',
    },
    btnDeleteText: {
        color: '#EF4444',
        fontWeight: 'bold',
    },
});
