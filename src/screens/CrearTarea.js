
import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert } from 'react-native';
import { createTask } from '../services/tareaService';
import { auth } from '../config/firebase';

const CrearTarea = ({ navigation }) => {
  const [titulo, setTitulo] = useState('');
  const [descripcion, setDescripcion] = useState('');

  const handleCreateTask = async () => {
    try {
      await createTask({ 
        titulo, 
        descripcion, 
        estado: 'pendiente', 
        uidUsuario: auth.currentUser.uid,
        fecha: new Date()
      });
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', error.message);
    }
  };

  return (
    <View>
      <Text>Crear Tarea</Text>
      <TextInput placeholder="Título" value={titulo} onChangeText={setTitulo} />
      <TextInput placeholder="Descripción" value={descripcion} onChangeText={setDescripcion} />
      <Button title="Crear Tarea" onPress={handleCreateTask} />
    </View>
  );
};

export default CrearTarea;
