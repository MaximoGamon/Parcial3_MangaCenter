import React from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import ProductCard from "../components/ProductCard";

export default function ProductListScreen({ navigation }) {
    const products = [
        {
            id: "1",
            name: "Coleccion completa Vagabond",
            price: 9490,
            image: require("../../assets/vagabond.jpg"),
            description: "Vagabond es un aclamado manga seinen escrito e ilustrado por Takehiko Inoue (autor de Slam Dunk) que narra la vida del legendario espadachín japonés Miyamoto Musashi.",
        },
        {
            id: "2",
            name: "Coleccion completa Monster",
            price: 3000,
            image: require("../../assets/Monster.jpg"),
            description: "Monster, obra maestra de Naoki Urasawa (1994-2001), es un thriller psicológico de suspense intenso que sigue al neurocirujano Kenzo Tenma en Alemania. ",
        },
        {
            id: "3",
            name: "Coleccion completa Hunter x Hunter",
            price: 5500,
            image: require("../../assets/HxH.webp"),
            description: "Hunter × Hunter es un manga de aventura y acción creado por Yoshihiro Togashi (iniciado en 1998) que sigue a Gon Freecss, un niño que busca convertirse en Hunter para encontrar a su padre.",
        },
        {
            id: "4",
            name: "Coleccion completa Chainsaw Man Parte 1",
            price: 1700,
            image: require("../../assets/CSM.jpg"),
            description: "Chainsaw Man Parte 1, conocida como el arco de Seguridad Pública (volúmenes 1-11), es un manga de acción Gore y humor negro escrito por Tatsuki Fujimoto.",
        },
    ];

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Catálogo de Productos</Text>
            <FlatList
                data={products}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <ProductCard 
                        name={item.name} 
                        price={item.price} 
                        image={item.image} 
                        description={item.description} 
                        navigation={navigation} 
                    />
                )}
                contentContainerStyle={styles.listContainer}
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#121212", 
        paddingHorizontal: 16,
        paddingTop: 20,
    },

    title: {
        fontSize: 26,
        fontWeight: "700",
        color: "#E74C3C", 
        marginBottom: 18,
    },

    listContainer: {
        paddingBottom: 20,
        
    }
});