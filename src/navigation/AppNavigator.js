import { useEffect, useState } from 'react';
import { ActivityIndicator, View, StyleSheet } from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import { cargarMotos } from '../data/motosDB';
 
import{
    LoginScreen,
    RegisterScreen,
    AdminScreen,
    AddMotoScreen,
    EditMotoScreen,
    HomeScreen,
    DetailScreen,
}from "../screen/index";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        cargarMotos().finally(() => setIsLoading(false));
    }, []);

    if (isLoading) {
        return (
            <View style={styles.loading}>
                <ActivityIndicator size="large" color="#38BDF8" />
            </View>
        );
    }

    return (
        <NavigationContainer>

            <Stack.Navigator initiaRouteName="Login"
            screenOptions={{ headerShown: false }}>
                <Stack.Screen name="Login" component={LoginScreen}/>
                <Stack.Screen name="Register" component={RegisterScreen}/>
                <Stack.Screen name="Admin" component={AdminScreen}/>
                <Stack.Screen name="AddMoto" component={AddMotoScreen}/>
                <Stack.Screen name="EditMoto" component={EditMotoScreen}/>
                <Stack.Screen name="Home" component={HomeScreen}/>
                <Stack.Screen name="Detail" component={DetailScreen}/>
            </Stack.Navigator>
        </NavigationContainer>
    )
}

const styles = StyleSheet.create({
    loading: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#0A0F1C',
    },
});