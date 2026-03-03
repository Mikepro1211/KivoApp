import React from "react";
import { BackHandler } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
const Tab = createBottomTabNavigator();

//importacion de pantallas adentro de taba navigation
import HomeSub from "../Screen/HomeSub";
import Discover from "../Screen/Discover";
import Wallet from "../Screen/Wallet";
import Profile from "../Screen/Profile";

//importaciond de iconos
import Ionicons from "@expo/vector-icons/Ionicons";


export default function MyTabNavigation(){
  
    useFocusEffect(
        React.useCallback(() => {
            const onBackPress = () => {
                return true; // Return true to stop default back behavior
            };
            BackHandler.addEventListener('hardwareBackPress', onBackPress);
            return () => BackHandler.removeEventListener('hardwareBackPress', onBackPress);
        }, [])
    );
    
    return (
        <Tab.Navigator  screenOptions={{headerShown: false , animation: "shift" ,}} >
         {/**Pantallas configuradas con su respectivo icono */}
            <Tab.Screen name="Inicio" component={HomeSub} options={{tabBarIcon: ()=> {return (<Ionicons name="home-outline" size={24} color="black" />)}}} />
            <Tab.Screen name="Discover" component={Discover} options={{tabBarIcon: ()=>{return (<Ionicons name="planet-outline" size={24} color="black" />)}}}/>
            <Tab.Screen name="Wallet" component={Wallet}  options={{tabBarIcon:()=>{return(<Ionicons name="wallet-outline" size={24} color="black"/>)}}}/>
            <Tab.Screen name= "Profile" component={Profile} options={{tabBarIcon:()=>{return(<Ionicons name="person-outline" size={24} color ="black"/>)}}}/>
        </Tab.Navigator>
    )
}