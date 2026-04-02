import React from "react";
import {View, Text,FlatList,StyleSheet,TouchableOpacity,Image} from "react-native";
export default function CartScreen({ cart, setCart }) {
    const total = cart.reduce((sum, item) => sum + item.price, 0);

    
    const removeItem = (indexToRemove) => {
        const newCart = cart.filter((_, index) => index !== indexToRemove);
        setCart(newCart);
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Mi Carrito</Text>

            <FlatList
                data={cart}
                keyExtractor={(_, index) => index.toString()}
                renderItem={({ item, index }) => (
                    <View style={styles.card}>
                        <Image source={item.image} style={styles.image} />

                        <View style={styles.info}>
                            <Text style={styles.name}>{item.name}</Text>
                            <Text style={styles.price}>${item.price}</Text>
                        </View>

                        <View>
                            
                            <TouchableOpacity 
                                style={styles.button} 
                                onPress={() => removeItem(index)}
                            >
                                <Text style={styles.deleteButton}> 🗑️ </Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                )}
                ListEmptyComponent={
                    <Text style={styles.emptyText}> Tu carrito está vacío </Text>
                }
                contentContainerStyle={styles.listContainer}
            />

            <Text style={styles.total}> Total: ${total.toFixed(2)} </Text>

            
            <TouchableOpacity style={styles.button} onPress={() => setCart([])}>
                <Text style={styles.buttonText}> Vaciar carrito </Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#121212",
        padding:16,
    },

    title: {
        fontSize: 26,
        fontWeight: "700",
        color: "#fff",
        marginBottom: 18,
    },

    card: {
        flexDirection: "row",
        backgroundColor: "#fff",
        borderRadius: 12,
        marginBottom: 12,
        overflow: "hidden",
        elevation: 3,
        alignItems: "center", 
        paddingRight: 12,

    },

    image: {
        width: 90,
        height: 90,
    },

    info :{
        padding: 12,
        justifyContent: "center",
        flex: 1,
    },

    name: {
        fontSize: 16,
        fontWeight: "600",
        color: "#fff",
        
    },

    price: {
        fontSize: 15,
        color:  "#2ecc71",
        marginTop: 6,
        fontWeight: "600",
    },

    emptyText: {
        fontSize: 16,
        color: "#777",
        textAlign: "center",
        marginTop: 40,
    },

    lsitContainer: {
        paddingBottom: 20,
    },  

    total: {
        fontSize: 20,
        fontWeight: "700",
        marginTop: 10,
        marginBottom: 14,
        color: "#fff"
    },

    button: {
        backgroundColor: "#000",
        padding: 15,
        borderRadius: 10,
        alignItems: "center",
    },

    buttonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
    },

    deleteButton: {
        backgroundColor: "#f0f0f0", 
        padding: 8,
        borderRadius: 8,
        width: 40,
        height: 40,
        justifyContent: "center",
        alignItems: "center",
    },

});