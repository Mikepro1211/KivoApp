import {Text , StyleSheet , View , Image , FlatList, TouchableOpacity} from "react-native"
import {Color} from "../constants/Color"
import Ionicons from "@expo/vector-icons/Ionicons";




export default function Profile(){

     const opciones = [
        {
            id: 1  , 
            name: "Purchase History" , 
            icon : "heart"
        } , 
        {
            id: 2  , 
            name: "Payment Methods" ,
            icon : "heart"
        } ,
        {
            id: 3 , 
            name: "Notification settings" , 
            icon : "heart"
        } , 
        {
            id:4 , 
            name  : "Help & Support", 
            icon : "heart"
        }
     ]
    
    return (
        <>
        {/**Primer contenedor */}        
        <View style={styles.container}>
        <Text style={styles.titulo}> Perfil</Text>
        <Image  style={styles.AvatarStyle} source= {{uri: "https://avatars.githubusercontent.com/u/53612278?v=4"}}/>
        <Text>Miguel Perez</Text>
        <Text>miguelalexander890@gmai.com</Text>
        </View>

        {/*Inicio segundo contenedor*/}
        <View style={styles.secondContainer}>
        <Text>Account settings</Text>
         <FlatList
            data={opciones}
            keyExtractor={(item)=>item.id}
            renderItem={({item , index})=>
            <View style={styles.FlatListItemContainer}>
            <View style={{flexDirection: "row" , justifyContent: "space-between" }}> 
            <Ionicons name= {item.icon} size ={32} color ={Color.Primary}/>
            <Text>{item.name}</Text>
            <TouchableOpacity onPress={()=>console.log("mmmmmm")}>
                <Ionicons name= "arrow-forward" size ={32} color ={Color.Primary}/>
            </TouchableOpacity>
            </View>
            </View>}
         /> 
         <TouchableOpacity onPress={()=> console.warn("Log out")}>
            <Text>Logout</Text>
         </TouchableOpacity> 
        </View>
        
        
        </>

    )
}

const styles = StyleSheet.create({
    container : {
        flex: 1 ,   
        alignItems: "center",
        backgroundColor: Color.Background,
        padding: 16 
    } , 
    secondContainer:{
        flex: 2 , 
        margin: 16 , 
        padding: 16 ,
        backgroundColor: Color.Background ,

    } , 
    
    titulo: {
        fontSize: 20,
        fontWeight: "bold",
        color: Color.DarkText,
        marginTop: 20,
    } , 
    AvatarStyle: {
        width: 100,
        height: 100,
        borderRadius: 50,
        marginTop: 15 , 
    } , 
    FlatListItemContainer:{ 
      margin: 10 , 
      padding: 10 , 
      width: "auto" , 
      height: 50 , 
    }

})