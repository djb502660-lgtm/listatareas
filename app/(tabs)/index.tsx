import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Link } from "expo-router";

export default function Home() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>App de Tareas con Firebase 📋</Text>
      <Text style={styles.subtitulo}>
        Control de tareas para Admin y Usuarios.
      </Text>

      {/* Botón para ir al Login */}
      <Link href="/login" asChild>
        <TouchableOpacity style={styles.boton}>
          <Text style={styles.botonTexto}>Iniciar Sesión</Text>
        </TouchableOpacity>
      </Link>

      {/* Botón para ir al Registro */}
      <Link href="/register" asChild>
        <TouchableOpacity style={[styles.boton, styles.botonSec]}>
          <Text style={styles.botonTextoSec}>Registrarse</Text>
        </TouchableOpacity>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 80,
    paddingHorizontal: 20,
    backgroundColor: "#fff",
  },
  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 10,
  },
  subtitulo: {
    fontSize: 16,
    color: "#666",
    marginBottom: 30,
  },
  boton: {
    backgroundColor: "#007bff",
    paddingVertical: 15,
    borderRadius: 8,
    marginBottom: 15,
  },
  botonTexto: {
    textAlign: "center",
    color: "#fff",
    fontSize: 17,
  },
  botonSec: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#007bff",
  },
  botonTextoSec: {
    textAlign: "center",
    color: "#007bff",
    fontSize: 17,
  },
});
