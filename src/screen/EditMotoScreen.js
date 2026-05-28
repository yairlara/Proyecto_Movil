// src/screens/EditMotoScreen.js
import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert, ScrollView, Pressable } from 'react-native';
import { getMotoById, updateMoto } from '../data/motosDB';

const EditMotoScreen = ({ navigation, route }) => {
    const { motoId } = route.params;
    const moto = getMotoById(motoId);

    if (!moto) { navigation.goBack(); return null; }

    const [nombre, setNombre] = useState(moto.nombre);
    const [marca, setMarca] = useState(moto.marca);
    const [precio, setPrecio] = useState(String(moto.precio));
    const [estado, setEstado] = useState(moto.estado);
    const [imagen, setImagen] = useState(moto.imagen || '');
    const [descripcion, setDescripcion] = useState(moto.descripcion || '');

    const estados = ['Disponible', 'Vendida', 'Reservada'];

    const handleActualizar = () => {
        if (!nombre || !marca || !precio) {
            Alert.alert('Error', 'Nombre, marca y precio son obligatorios');
            return;
        }

        const precioNum = Number(precio);
        if (isNaN(precioNum)) {
            Alert.alert('Error', 'El precio debe ser un número');
            return;
        }

        updateMoto(motoId, nombre, marca, precioNum, estado, imagen, descripcion);
        Alert.alert('Éxito', `"${nombre}" fue actualizada correctamente`, [
            { text: 'OK', onPress: () => navigation.navigate('Admin') }
        ]);
    };

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            <Text style={styles.title}>Actualizar Moto</Text>
            <Text style={styles.subtitle}>Modifica los datos de la moto</Text>

            <Text style={styles.label}>Nombre</Text>
            <TextInput
                style={styles.input}
                placeholder="Ej: Yamaha R1"
                placeholderTextColor="#888"
                value={nombre}
                onChangeText={setNombre}
            />

            <Text style={styles.label}>Marca</Text>
            <TextInput
                style={styles.input}
                placeholder="Ej: Yamaha"
                placeholderTextColor="#888"
                value={marca}
                onChangeText={setMarca}
            />

            <Text style={styles.label}>Precio</Text>
            <TextInput
                style={styles.input}
                placeholder="Ej: 18000"
                placeholderTextColor="#888"
                keyboardType="numeric"
                value={precio}
                onChangeText={setPrecio}
            />

            <Text style={styles.label}>Estado</Text>
            <View style={styles.estadosRow}>
                {estados.map((opcion) => (
                    <Pressable
                        key={opcion}
                        style={[
                            styles.estadoBtn,
                            estado === opcion
                                ? styles.estadoActivo
                                : styles.estadoInactivo
                        ]}
                        onPress={() => setEstado(opcion)}
                    >
                        <Text style={[
                            styles.estadoBtnText,
                            estado === opcion && styles.estadoBtnTextActivo
                        ]}>{opcion}</Text>
                    </Pressable>
                ))}
            </View>

            <Text style={styles.label}>Imagen</Text>
            <TextInput
                style={styles.input}
                placeholder="https://..."
                placeholderTextColor="#888"
                keyboardType="url"
                value={imagen}
                onChangeText={setImagen}
            />

            <Text style={styles.label}>Descripción</Text>
            <TextInput
                style={[styles.input, styles.inputDescripcion]}
                placeholder="Descripción de la moto..."
                placeholderTextColor="#888"
                multiline
                numberOfLines={4}
                value={descripcion}
                onChangeText={setDescripcion}
            />

            <View style={styles.buttonContainer}>
                <Button title="Actualizar Moto" onPress={handleActualizar} color="#38BDF8" />
            </View>
            <View style={styles.buttonContainer}>
                <Button title="Cancelar" onPress={() => navigation.goBack()} color="#6B7280" />
            </View>
        </ScrollView>
    );
};

export default EditMotoScreen

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0A0F1C',
    },
    content: {
        padding: 20,
        paddingTop: 50,
    },
    title: {
        fontSize: 26,
        color: '#fff',
        fontWeight: 'bold',
        textAlign: 'center',
    },
    subtitle: {
        color: '#9CA3AF',
        textAlign: 'center',
        marginBottom: 30,
    },
    label: {
        color: '#9CA3AF',
        marginBottom: 5,
        marginTop: 10,
    },
    input: {
        backgroundColor: '#111827',
        borderRadius: 10,
        padding: 12,
        color: '#fff',
        borderWidth: 1,
        borderColor: '#1F2937',
    },
    inputDescripcion: {
        height: 100,
        textAlignVertical: 'top',
    },
    estadosRow: {
        flexDirection: 'row',
        gap: 10,
    },
    estadoBtn: {
        flex: 1,
        paddingVertical: 10,
        borderRadius: 10,
        borderWidth: 1,
        alignItems: 'center',
    },
    estadoActivo: {
        borderColor: '#38BDF8',
        backgroundColor: '#38BDF833',
    },
    estadoInactivo: {
        borderColor: '#1F2937',
        backgroundColor: '#111827',
    },
    estadoBtnText: {
        color: '#9CA3AF',
        fontWeight: 'bold',
    },
    estadoBtnTextActivo: {
        color: '#38BDF8',
    },
    buttonContainer: {
        marginTop: 15,
        borderRadius: 10,
        overflow: 'hidden',
    },
});
