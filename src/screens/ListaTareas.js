
import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, Button, Alert } from 'react-native';
import { getTasks, updateTask, deleteTask } from '../services/tareaService';

const ListaTareas = () => {
  const [tareas, setTareas] = useState([]);

  useEffect(() => {
    const fetchTasks = async () => {
      const tasksData = await getTasks();
      setTareas(tasksData.docs.map(doc => ({ ...doc.data(), id: doc.id })));
    };
    fetchTasks();
  }, []);

  const handleUpdate = async (id, estado) => {
    try {
        await updateTask(id, { estado: estado === 'pendiente' ? 'completada' : 'pendiente' });
    } catch (error) {
        Alert.alert("Error", error.message)
    }
  }

  const handleDelete = async (id) => {
    try {
        await deleteTask(id);
    } catch (error) {
        Alert.alert("Error", error.message)
    }
  }

  return (
    <View>
      <Text>Lista de Tareas</Text>
      <FlatList
        data={tareas}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View>
            <Text>{item.titulo}</Text>
            <Text>{item.descripcion}</Text>
            <Text>{item.estado}</Text>
            <Button title={item.estado === 'pendiente' ? 'Marcar como Completada' : 'Marcar como Pendiente'} onPress={() => handleUpdate(item.id, item.estado)} />
            <Button title="Eliminar" onPress={() => handleDelete(item.id)} />
          </View>
        )}
      />
    </View>
  );
};

export default ListaTareas;
