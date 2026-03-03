import { useLayoutEffect } from "react";
import {
  Text,
  View,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  ScrollView, 
  Image
} from "react-native";
import { Color } from "../constants/Color";
import { CustomerTextInput } from  "../Components/TextInput"

export default function Register({ navigation }) {
  // Configuración del Header
  
  useLayoutEffect(() => {
    navigation.setOptions({
      headerStyle: {
        backgroundColor: "#F9FAFB",
        elevation: 0,
        shadowOpacity: 0,
      },
      headerShadowVisible: false,
      headerTitle: "", // Ocultar título por defecto
    });
  }, [navigation]);

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View style={styles.container}>
          
          {/* Encabezado del Formulario */}
          <View style={styles.headerContainer}>
            
          
            <Text style={styles.titulo}>Crear Cuenta</Text>
            <Text style={styles.subtitulo}>
              Ingresa tus datos para registrarte en Kivo
            </Text>
          </View>

          {/* Campos del Formulario */}
          <View style={styles.formContainer}>
            <Text style={styles.label}>Nombre Completo</Text>
            <TextInput 
              style={styles.input} 
              placeholder="Ej. Juan Pérez" 
            />

            <Text style={styles.label}>Correo Electrónico</Text>
            <TextInput
              style={styles.input}
              placeholder="ejemplo@correo.com"
              keyboardType="email-address"
            />

            <Text style={styles.label}>Contraseña</Text>
            <TextInput
              style={styles.input}
              placeholder="********"
              secureTextEntry
            />

            {/* Botón de Registro */}
            <TouchableOpacity
              style={styles.button}
              onPress={() => {
                // Aquí iría la lógica de registro
                console.log("Registrando usuario...");
                navigation.navigate("Landing");
              }}
            >
              <Text style={styles.buttonText}>Registrarse</Text>
            </TouchableOpacity>

            {/* Pie de página para ir al Login */}
            <View style={styles.footer}>
              <Text style={styles.footerText}>¿Ya tienes cuenta? </Text>
              <TouchableOpacity onPress={() => navigation.navigate("Login")}>
                <Text style={styles.link}>Inicia Sesión</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  headerContainer: {
    padding: 20,
    alignItems: "center",
    marginTop: 10,
  },
  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    color: Color.DarkText || "#000",
    marginBottom: 10,
    fontFamily: "Poppins", // Asegúrate de que la fuente esté cargada
  },
  subtitulo: {
    fontSize: 14,
    color: "gray",
    textAlign: "center",
    fontFamily: "Poppins_400Regular",
  },
  formContainer: {
    paddingHorizontal: 32,
    paddingTop: 10,
  },
  label: {
    marginBottom: 8,
    fontWeight: "500",
    color: "#333",
  },
  input: {
    backgroundColor: "#E5E7EB",
    borderRadius: 10,
    height: 50,
    padding: 15,
    marginBottom: 20,
  },
  button: {
    backgroundColor: Color.Primary,
    height: 50,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 30,
    marginBottom: 20,
  },
  footerText: {
    color: "gray",
  },
  link: {
    color: Color.Primary,
    fontWeight: "bold",
  },
});
