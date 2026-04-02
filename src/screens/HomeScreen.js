import React from "react";
import { View, Text, Image, ScrollView, TouchableOpacity, StyleSheet } from "react-native";

export default function HomeScreen({ navigation }) {
    return (
        <ScrollView style={styles.container}>
            <Image
                source={require('../../assets/logo.png')}
                style={styles.logo}
            />

            <Text style={styles.sectionTitle}>
                MANGA CENTER
            </Text>

            <Image
                source={require('../../assets/banner.png')}
                style={styles.banner}
            />

            <Text style={styles.sectionTitle}>
                Productos destacados
            </Text>

            <View style={styles.productsPreview}>
                <View style={styles.productCard}>
                    <Text style={styles.productText}>Producto 1</Text>
                </View>

                <View style={styles.productCard}>
                    <Text style={styles.productText}>Producto 2</Text>
                </View>
            </View>

            <Image
                source={require('../../assets/banner2.jpeg')}
                style={styles.banner}
            />

            <TouchableOpacity
                style={styles.button}
                onPress={() => navigation.navigate("ProductList")}
            >
                <Text style={styles.buttonText}> Ver catálogo </Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.buttonSecondary}
                onPress={() => navigation.navigate("Carrito")}
            >
                <Text style={styles.buttonTextSecondary}> Ver carrito </Text>
            </TouchableOpacity>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#121212", 
    },

    logo: {
        width: 250,
        height: 100,
        alignSelf: "center",
        marginTop: 20,
        resizeMode: "contain",
        
    },

    banner: {
        width: "90%",
        height: 180,
        alignSelf: "center",
        borderRadius: 12,
        marginTop: 20,
        borderWidth: 1,
        borderColor: "#333", 
    },

    sectionTitle: {
        fontSize: 22,
        fontWeight: "bold",
        alignSelf: "center",
        marginTop: 30,
        color: "#FFFFFF", 
        textTransform: "uppercase",
        letterSpacing: 1, 
    },

    productsPreview: {
        flexDirection: "row",
        justifyContent: "space-around",
        marginTop: 20,
    },

    productCard: {
        width: 140,
        height: 140,
        backgroundColor: "#1E1E1E", 
        borderRadius: 12,
        justifyContent: "center",
        alignItems: "center",
        elevation: 5,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.5,
        shadowRadius: 3,
    },

    productText: {
        color: "#888", 
        fontWeight: "600",
    },

    button: {
        backgroundColor: "#E74C3C", 
        width: "75%",
        height: 55,
        alignSelf: "center",
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 8,
        marginTop: 25,
    },

    buttonText: {
        color: "white",
        fontSize: 16,
        fontWeight: "900",
        textTransform: "uppercase",
    },

    buttonSecondary: {
        backgroundColor: "transparent",
        width: "75%",
        height: 55,
        alignSelf: "center",
        justifyContent: "center",
        alignItems: "center",
        marginTop: 15,
        marginBottom: 40,
        borderWidth: 1,
        borderColor: "#444", 
    },

    buttonTextSecondary: {
        color: "#AAA",
        fontSize: 16,
        fontWeight: "bold",
    }
});