
import React from 'react';
import { View, Text, Button } from 'react-native';
import { logoutUser } from '../services/authService';

const AdminHome = ({ navigation }) => {
  const handleLogout = async () => {
    await logoutUser();
    navigation.navigate('Login');
  };

  return (
    <View>
      <Text>Admin Home</Text>
      <Button title="Crear Tarea" onPress={() => navigation.navigate('CrearTarea')} />
      <Button title="Ver Tareas" onPress={() => navigation.navigate('ListaTareas')} />
      <Button title="Logout" onPress={handleLogout} />
    </View>
  );
};

export default AdminHome;
