// src/screens/LoginScreen.js
import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert, Pressable } from 'react-native';
import { validateUser,  } from '../data/usersDB';   // importar validador


const LoginScreen = ({navigation}) => {
    const [correo, setCorreo] = useState('');
    const [password, setPassword] = useState('');
    
    const handleLogin = () => {
        if (!correo || !password) {
        Alert.alert('Error', 'Debes ingresar correo y contraseña');
        return;
        }

        const result = validateUser(correo, password);
        console.log(result)

        if (!result.ok) {

            if (result.reason === 'not_found') {
                Alert.alert('Error', 'No existe un usuario con ese correo');
            } else if (result.reason === 'wrong_password') {
                Alert.alert('Error', 'Contraseña incorrecta');
            }
        return;
        }
         // // Si todo está bien
        Alert.alert(
            'Bienvenido',
            `Hola ${result.user.nombre}, has iniciado sesión correctamente`
        );

        // LOGIN CORRECTO → NAVEGAR@
        //navigation.navigate("Admin"); // ← CAMBIA POR TU SCREEN
        // LOGIN CORRECTO → DIFERENCIAR ROL
        if (correo === 'admin@gmail.com') {
        navigation.navigate('Admin');
        } else {
        Alert.alert('Info', 'Módulo de usuario próximamente');
        }

    };

    return (
    <View style={styles.container}>
        
        <Text style={styles.title}>Iniciar Sesión</Text>
        <Text style={styles.subtitle}>Accede a tu cuenta</Text>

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

        {/* 🔵 DEJAMOS EL BUTTON */}
        <View style={styles.buttonContainer}>
            <Button title="Iniciar Sesión" onPress={handleLogin} color="#38BDF8" />
        </View>

        <Text style={styles.registerText}>
            ¿No tienes cuenta?{' '}
            <Text style={styles.link} onPress={() => navigation.navigate('Register')}>
                Regístrate
            </Text>
        </Text>

    </View>
);
}

export default LoginScreen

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
        borderRadius: 10,
        overflow: 'hidden', // 👈 importante para redondear el Button
    },
    registerText: {
        color: '#9CA3AF',
        textAlign: 'center',
        marginTop: 20,
    },
    link: {
        color: '#38BDF8',
        fontWeight: 'bold',
    },
});