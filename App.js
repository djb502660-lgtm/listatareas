
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import Login from './src/screens/Login';
import Registro from './src/screens/Registro';
import AdminHome from './src/screens/AdminHome';
import UserHome from './src/screens/UserHome';
import CrearTarea from './src/screens/CrearTarea';
import ListaTareas from './src/screens/ListaTareas';

const Stack = createStackNavigator();

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Registro" component={Registro} />
        <Stack.Screen name="AdminHome" component={AdminHome} />
        <Stack.Screen name="UserHome" component={UserHome} />
        <Stack.Screen name="CrearTarea" component={CrearTarea} />
        <Stack.Screen name="ListaTareas" component={ListaTareas} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
