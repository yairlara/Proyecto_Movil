// src/screens/RegisterScreen.js
import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert, Pressable } from 'react-native';
import { saveUser } from '../data/usersDB';   // importar nuestro "diccionario"

const RegisterScreen = ({ navigation }) => {
    const [nombre, setNombre] = useState('');
    const [correo, setCorreo] = useState('');
    const [password, setPassword] = useState('');

    const handleRegister = () => {
        if (!nombre || !correo || !password) {
        Alert.alert('Error', 'Todos los campos son obligatorios');
        return;
        }

        // Guardar en el diccionario
        const ok = saveUser(nombre, correo, password);

        if (!ok) {
        Alert.alert('Error', 'Ya existe un usuario con ese correo');
        return;
        }

        Alert.alert('Registro exitoso', 'Ahora puedes iniciar sesión', [
        {
            text: 'Ir a Login',
            onPress: () => navigation.navigate('Login'),
        },
        ]);
    };

    return (
    <View style={styles.container}>

        <Text style={styles.title}>Crear Cuenta</Text>
        <Text style={styles.subtitle}>Regístrate para continuar</Text>

        <Text style={styles.label}>Nombre completo</Text>
        <TextInput
            style={styles.input}
            placeholder="Juan Pérez"
            placeholderTextColor="#888"
            value={nombre}
            onChangeText={setNombre}
        />

        <Text style={styles.label}>Correo electrónico</Text>
        <TextInput
            style={styles.input}
            placeholder="usuario@ejemplo.com"
            placeholderTextColor="#888"
            keyboardType="email-address"
            autoCapitalize="none"
            value={correo}
            onChangeText={setCorreo}
        />

        <Text style={styles.label}>Contraseña</Text>
        <TextInput
            style={styles.input}
            placeholder="********"
            placeholderTextColor="#888"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
        />

        {/* el Button */}
        <View style={styles.buttonContainer}>
            <Button title="Registrarse" onPress={handleRegister} color="#38BDF8" />
        </View>

        <Text style={styles.loginText}>
            ¿Ya tienes cuenta?{' '}
            <Text style={styles.link} onPress={() => navigation.navigate('Login')}>
                Inicia sesión
            </Text>
        </Text>

    </View>
);   
}

export default RegisterScreen

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0A0F1C',
        padding: 20,
        justifyContent: 'center',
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
    buttonContainer: {
        marginTop: 25,
        borderRadius: 12,
        overflow: 'hidden',
    },
    loginText: {
        color: '#9CA3AF',
        textAlign: 'center',
        marginTop: 20,
    },
    link: {
        color: '#38BDF8',
        fontWeight: 'bold',
    },
});