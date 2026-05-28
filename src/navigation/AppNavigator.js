import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
 
import{
    LoginScreen,
    RegisterScreen,
    AdminScreen,
    AddMotoScreen,
    EditMotoScreen,
}from "../screen/index";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
    return (
        <NavigationContainer>

            <Stack.Navigator initiaRouteName="Login"
            screenOptions={{ headerShown: false }}>
                <Stack.Screen name="Login" component={LoginScreen}/>
                <Stack.Screen name="Register" component={RegisterScreen}/>
                <Stack.Screen name="Admin" component={AdminScreen}/>
                <Stack.Screen name="AddMoto" component={AddMotoScreen}/>
                <Stack.Screen name="EditMoto" component={EditMotoScreen}/>
            </Stack.Navigator>
        </NavigationContainer>
    )}