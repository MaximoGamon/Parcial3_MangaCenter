import { View, Text, TouchableOpacity, Image, StyleSheet } from "react-native";
import { useState } from "react";
import { Ionicons } from "@expo/vector-icons";

export default function SettingsScreen() {
  const [showAccount, setShowAccount] = useState(false);
  const [showAddress, setShowAddress] = useState(false);

  return (
    <View style={styles.container}>

      
      <Image 
        source={require("../../assets/user.png")} 
        style={styles.profileImage}
      />

      <Text style={styles.title}>Configuración</Text>

      
      <TouchableOpacity
        onPress={() => setShowAccount(!showAccount)}
        style={styles.button}
      >
        <Ionicons name="person" size={24} color="#fff" />
        <Text style={styles.buttonText}>Cuenta</Text>
      </TouchableOpacity>

      
      {showAccount && (
        <View style={styles.content}>
          <Text style={styles.text}>Nombre: Invitado</Text>
          <Text style={styles.text}>Email: user@gmail.com</Text>
        </View>
      )}

      
      <TouchableOpacity
        onPress={() => setShowAddress(!showAddress)}
        style={styles.button}
      >
        <Ionicons name="location" size={24} color="#fff" />
        <Text style={styles.buttonText}>Dirección</Text>
      </TouchableOpacity>

      
      {showAddress && (
        <View style={styles.content}>
          <Text style={styles.text}>Calle: SN</Text>
          <Text style={styles.text}>Ciudad: Durango</Text>
        </View>
      )}

      
      <TouchableOpacity
        onPress={() => alert("Cuenta cerrada")}
        style={styles.deleteButton}
      >
        <Text style={styles.deleteText}>Cerrar cuenta</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    padding: 20,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignSelf: "center",
    marginBottom: 10,
  },
  title: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1e1e1e",
    padding: 15,
    borderRadius: 10,
    marginTop: 15,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    marginLeft: 10,
    fontWeight: "bold",
  },
  content: {
    marginLeft: 10,
    marginTop: 10,
  },
  text: {
    color: "#fff",
    marginBottom: 5,
  },
  deleteButton: {
    marginTop: 30,
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "red",
    alignItems: "center",
  },
  deleteText: {
    color: "red",
    fontWeight: "bold",
  },
});