
import { db } from '../config/firebase';
import { collection, addDoc, getDocs, where, query, doc, updateDoc, deleteDoc } from 'firebase/firestore';

const tareasCollection = collection(db, 'tareas');

export const createTask = (tarea) => {
  return addDoc(tareasCollection, tarea);
};

export const getTasks = () => {
  return getDocs(tareasCollection);
};

export const getTasksByUid = (uid) => {
  const q = query(tareasCollection, where("uidUsuario", "==", uid));
  return getDocs(q);
};

export const updateTask = (id, data) => {
    const taskDoc = doc(db, "tareas", id);
    return updateDoc(taskDoc, data);
};

export const deleteTask = (id) => {
    const taskDoc = doc(db, "tareas", id);
    return deleteDoc(taskDoc);
};
