import {Text , StyleSheet , View} from "react-native"
import { useLayoutEffect } from "react";
import { SafeAreaView } from 'react-native-safe-area-context';
import { Color } from "../constants/Color";
import MyTabNavigation from "../Navigation/BottonTabNavigationHome";

export default function Home ({navigation}){
     // Configuración del Header
      useLayoutEffect(() => {
        navigation.setOptions({
          headerStyle: {
            backgroundColor: "#F9FAFB",
            elevation: 0,
            shadowOpacity: 0,
          },
          headerShadowVisible: false,
          headerTitle: "", // Ocultar título por defecto si deseas
        });
      }, [navigation]);
    return (
        <SafeAreaView style={styles.container}>
            <MyTabNavigation/>
        </SafeAreaView>
        
    )
}


const styles = StyleSheet.create({
    container : {
        flex:   1 , 
        backgroundColor: Color.Background
    } , 
    headerContainer: {
        flex: 2 , 
        backgroundColor : "red"
    } , 
    headerContainersecond : {
        flex: 2, 
        backgroundColor : "blue"
    }


})