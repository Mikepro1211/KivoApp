import {
  Text,
  View,
  StyleSheet,
  Image,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { Color } from "../constants/Color";
import Ionicons from "@expo/vector-icons/Ionicons";
import { MaterialCommunityIcons } from '@expo/vector-icons';



export default function LoginScreen({navigation}) {
  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView contentContainerStyle={{ flexGrow: 2 }}>
      <View style={styles.contenedorLogo}>
        <Image
          source={require("../assets/splash-icon-light.png")}
          style={{ width: "70%", height: 50, marginTop: 10 }}
        />
        <Text style={styles.titulo}>Bienvenido</Text>
        <Text style={styles.subtitulo}>
          La forma más facil de comprar y gestionar tarjetas de regalo digitales desde tu celular
        </Text>
        
      </View>
      <View style={styles.contenedorForm}>
        <Text>Correo Electronico</Text>

          <TextInput
            style={styles.input}
            placeholder="Ingrese correo electronico"
          />
        <View style={styles.contrasenaContainer}>
          <Text>Contraseña</Text>
          <TouchableOpacity
            onPress={() => console.log("Olvidastes contrasena")}
          >
            <Text style={styles.forgetPassword}>Olvidaste tu contraseña</Text>
          </TouchableOpacity>
        </View>
          <TextInput style={styles.input} placeholder="Contraseña" />

        <TouchableOpacity
          onPress={() => console.log("Iniciar sesion")}
          style={styles.Button}
        >
          <Text style={styles.ButtonText}>Iniciar Sesión</Text>
        </TouchableOpacity>

        <View></View>
        <View style={styles.contenedorRedes}>
         
          <Text style={styles.subtituloRedes}>
            O continua con 
          </Text>
          
            <TouchableOpacity
              style={styles.googleButton}
              onPress={() => {
                console.log("Presionando Google");
              }}
            >
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                
                 
                <Ionicons name="logo-google" size={32} color="black" />
                <Text> Google</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.AppleButton}
              onPress={() => {
                console.log("Presionando Apple");
              }}
            >
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <Ionicons name="logo-apple" size={32} color="black" />
                <Text>Apple</Text>
              </View>
            </TouchableOpacity>
          

          <TouchableOpacity onPress={() => navigation.navigate("Register" , {
             nombre : "Mikepro"  , 
             edad : 26
          })}>
            <Text style={styles.subtituloRegister}>¿No tienes cuenta?</Text>
          </TouchableOpacity>
        </View>
      </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  contenedorLogo: {
    alignItems: "center",
    justifyContent: "center",
    padding: 32,
  },
  contenedorForm: {
    flex: 1, // Cambiado para que ocupe el espacio restante
    //backgroundColor : "green" ,
    justifyContent: "flex-start",
    paddingTop: 10,
    paddingLeft: 32,
    paddingRight: 32,
  },

  titulo: {
    fontFamily: "Poppins",
    fontWeight: "bold",
    fontSize: 24,
    margin: 10,
    color: "Color.DarkText",
  },
  subtitulo: {
    fontFamily: "Poppins_400Regular",
    fontSize: 12,
    margin: 10,
    textAlign: "center",
  },

  contrasenaContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  Button: {
    width: "100%",
    height: 50,
    padding: 10,
    borderRadius: 10,
    marginTop: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Color.Primary,
  },

  ButtonText: {
    color: "#ffffff",
  },

  input: {
    marginTop: 16,
    marginBottom: 10,
    borderRadius: 10,
    height: 50,
    padding: 15,
    backgroundColor: "#E5E7EB",
  },

  forgetPassword: {
    color: Color.Primary,
    fontWeight: "medium",
  },

  contenedorRedes: {
    flex: 2,
    alignItems: "center",
  },
  subtituloRedes: {
    fontFamily: "Poppins_400Regular",
    fontSize: 17,
    margin: 10,
    textAlign: "center",
    color: Color.DarkText,
  },

  
  googleButton: {
    backgroundColor: Color.Bordersoft,
    padding: 10,
    marginTop: 20 , 
    marginBottom: 10,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
    width: "50%",
  },

  AppleButton: {
    backgroundColor: Color.Bordersoft,
    padding: 10 , 
    marginBottom: 10,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
    width: "50%",
  },

  subtituloRegister: {
    marginTop: 30,
    color: Color.Primary,
  },
});
