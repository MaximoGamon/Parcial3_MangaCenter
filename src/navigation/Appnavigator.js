import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import HomeScreen from "../screens/HomeScreen";
import ProductListScreen from "../screens/ProductListScreen";
import ProductDetailScreen from "../screens/ProductDetailScreen";
import CartScreen from "../screens/CartScreen";
import ProfileScreen from "../screens/ProfileScreen";
import SettingsScreen from "../screens/SettingsScreen";

import { useState } from "react";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function HomeStack({cart, setCart}){
  return(
    <Stack.Navigator
    screenOptions={{
        headerStyle: {
          backgroundColor: "#121212", 
        },
        headerTintColor: "#fff", 
        headerTitleStyle: {
          fontWeight: "bold",
          letterSpacing: 1,
        },
      }}>
      <Stack.Screen 
      name = "HomeScreen"
      component={HomeScreen}
      options={{title: "Inicio"}}
      />

      <Stack.Screen 
      name = "ProductList"
      component={ProductListScreen}
      options={{title: "Productos"}}
      />

      <Stack.Screen
      name = "ProductDetail"
      options={{title: "Detalle del producto"}}
      >

      {(props) => (
        <ProductDetailScreen 
        {...props}
        cart = {cart}
        setCart={setCart}
        />

      )}
      </Stack.Screen>
    </Stack.Navigator>
  );
}

export default function AppNavigator() {
    const [cart, setCart] = useState([]);

  return (
    <NavigationContainer>

      <Tab.Navigator
    screenOptions={({ route }) => ({
      headerShown: false,

    tabBarStyle: {
      backgroundColor: "#121212",
      borderTopWidth: 0,
      height: 60,
    },

    tabBarActiveTintColor: "#fff",
    tabBarInactiveTintColor: "#888",

    tabBarLabelStyle: {
      fontSize: 12,
      marginBottom: 5,
    },

    tabBarIcon: ({ color, size }) => {
      let iconName;

      if (route.name === "Inicio") {
        iconName = "home";
      } else if (route.name === "Carrito") {
        iconName = "cart";
      } else if (route.name === "Perfil") {
        iconName = "person";
      }
        else if (route.name === "Config") {
        iconName = "settings";
      }

      return <Ionicons name={iconName} size={size} color={color} />;
    },
  })}
>

        <Tab.Screen name = "Inicio" options ={{headerShown:false}}>
           {() =>  <HomeStack cart={cart} setCart={setCart} />}
        </Tab.Screen>

        <Tab.Screen name ="Carrito">
          {(props) => <CartScreen {...props} cart ={cart} setCart={setCart} />}
        </Tab.Screen>

        <Tab.Screen name = "Perfil" component={ProfileScreen}/>

        <Tab.Screen 
          name="Config" 
          component={SettingsScreen}
        />

      </Tab.Navigator>

    </NavigationContainer>
  );
}