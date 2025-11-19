
import React from 'react';
import { View, Text, Button } from 'react-native';
import { logoutUser } from '../services/authService';

const UserHome = ({ navigation }) => {
  const handleLogout = async () => {
    await logoutUser();
    navigation.navigate('Login');
  };

  return (
    <View>
      <Text>User Home</Text>
      <Button title="Ver Tareas" onPress={() => navigation.navigate('ListaTareas')} />
      <Button title="Logout" onPress={handleLogout} />
    </View>
  );
};

export default UserHome;
