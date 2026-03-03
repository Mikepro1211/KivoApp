import { Text, View, StyleSheet , TouchableOpacity  , Image , FlatList, ScrollView } from "react-native";
import SearchBar from "react-native-platform-searchbar";
import { useState , useEffect } from "react";
import { Color } from "../constants/Color";
import Ionicons from "@expo/vector-icons/Ionicons";
import * as Location from 'expo-location';

const data = [
  {
    id: 1 ,
    name: "Artisan brew" , 
    image: "https://tse4.mm.bing.net/th/id/OIP.asi6XBzA7qtBMq2PZd2xogHaEO?rs=1&pid=ImgDetMain&o=7&rm=3" 
  } , 
  {
    id: 2 , 
    name: "Green house" , 
    image: "https://th.bing.com/th/id/R.a2ef026656bb634bca99b6436c9f18fd?rik=xA7%2f42%2fr9ey5GQ&pid=ImgRaw&r=0"
  }, 
  {
    id: 3 , 
    name: "Bakery" , 
    image: "https://i.pinimg.com/originals/10/ee/00/10ee001927550e780c943f1b4375d13a.jpg"
  } , 
  {
    id: 4 , 
    name: "Restaurant" , 
    image: "https://th.bing.com/th/id/R.3ffb49e3cc3b296ece3ab3fd7578375c?rik=jdatPQe%2fHownRw&pid=ImgRaw&r=0"
  }, 
  {
    id: 5 , 
    name: "Green house" , 
    image: "https://tse1.mm.bing.net/th/id/OIP.bS2NqFmL-5D49HivfK2DBgHaE7?rs=1&pid=ImgDetMain&o=7&rm=3"
  }
]

const categoris  = [
  {
     id: 1 , 
     name: "Restaurantes" ,
     iconName: "restaurant" 
  } , 
  {
    id: 2  , 
    name :  "Lectura",
    iconName: "book" 

  } , 
  {
    id: 3 , 
    name: "Servicios" , 
    iconName: "briefcase" 
  } , 
  {
    id: 4  , 
    name: "Bienestar" , 
    iconName: "barbell"  , 

  } , 
  {
    id: 5 , 
    name: "Salud" , 
    iconName: "heart-half"  , 
  } , 
  {
    id: 6  , 
    name: "Gimnasio" , 
    iconName: "barbell"  , 
  }
]

export default function HomeSub() {
  const [value, setValue] = useState("");

  //location
  const [location , setLocation] = useState(null)
  const [address, setAddress] = useState(null);
  const [errorMsg , setErrorMgs] = useState(null)

  useEffect(()=>{
    async function getCurrentLocation(){
        let {status} = await Location.requestForegroundPermissionsAsync();
        if ( status !==  'granted'){
            setErrorMgs("Permiso de ubicación denegado");
            return
        }

        let currentLocation = await Location.getCurrentPositionAsync({});
        setLocation(currentLocation);
        
        let addressResult  = await Location.reverseGeocodeAsync(currentLocation.coords);
        if (addressResult && addressResult.length > 0) {
          setAddress(addressResult[0]);
        }
    }
    getCurrentLocation();
  } , [])

  return (
    <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
      <View style={styles.containerHeader}>
        <View style={styles.subcontenedorHeader}>
        <View style={{ flexDirection: "row"}}>
          <Ionicons name="location" size={30} color="black"/>
          <View>  
          <Text> Ubicacion</Text>
          <Text style={styles.locationText}>
            {address
              ? `${address.district}, ${address.city}`
              : errorMsg || "Cargando ubicación..."}
          </Text>
          </View>
         </View> 
          <TouchableOpacity onPress={()=> console.log("Notificacion")}>
            <Ionicons name="notifications" size={30} color="black" />
          </TouchableOpacity>
        </View>
        <SearchBar value={value} onChangeText={setValue} placeholder="Buscar" style={styles.buscador} />
      </View>
      <View style={styles.containerPromociones}>
       <Image style={styles.promotionalImage} source={{uri : "https://static.vecteezy.com/system/resources/previews/046/128/949/large_2x/relaxing-ambiance-in-a-tropical-spa-with-candles-spa-setup-with-towels-in-a-lush-garden-concept-of-tranquility-therapeutic-environment-relaxation-therapy-and-lush-greenery-copy-space-photo.jpeg"} }/>
      
      </View>
      <View style={styles.containerMPopular}>
        <View style= {{flexDirection: "row" , justifyContent: "space-between" }}>
        <Text style={styles.sectionTittle}> Más populares</Text>
        <TouchableOpacity  onPress={()=> console.log("Click ver mas")}>
        <Text style={styles.seeMoreBotton}  > ver más</Text>
        </TouchableOpacity>
       
        </View>
         <FlatList
            data = {data}
            keyExtractor={(item)=>item.id}
            renderItem={({item , index})=>
            /**Estilo que regresa los mas populares */
            <View style= {styles.contenedorFlatListItem}>
            <Image  style={styles.ImageFlatListItem} source={{uri : item.image} }/>
            <View style={{flexDirection: "row" , justifyContent: "space-between" , padding: 10}}>
              <Text style={styles.CommerceTittle}>{item.name}</Text>
              <View style={{flexDirection: "row" }}>
              <Ionicons name ="star"  color="#f4bc60" size= {15}/>
              <Text style={{color : "#f4bc60"}}>4.5</Text>
              </View> 
            </View>
            {/**Texto quemado temporalmente por cuestiones de diseño */}
            <Text style={styles.commerceSubtitle}> Specialty coffe</Text>
            <View style={{flexDirection: "row" , justifyContent: "space-between" , padding: 10}}>
              <Text style={styles.specialRewars}> 5 % Reward </Text>
              <TouchableOpacity onPress={()=>{console.log("Agregaste elemento ")}}>
                <Ionicons  name="bag-add" color= "#f4bc60" size ={40}/>
              </TouchableOpacity>
            </View>
            </View>}
            horizontal={true}
            showsHorizontalScrollIndicator={true}
        />
      </View>
    
      <View style={styles.containerCategories}>
        <Text style={styles.sectionTittle}> Categorías</Text>
        <View style={{  flexDirection: "row" ,flexWrap: "wrap"}}>
          <FlatList
           data={categoris}
           keyExtractor={(item)=>item.id}
           renderItem={({item , index})=>
            <TouchableOpacity 
           onPress={()=> console.log("Presione ")} 
            >
              <Text>{item.name}</Text>
              <Ionicons  name = {item.iconName} color= {Color.Primary} size ={40}/> 
            </TouchableOpacity>
          }
          /> 
        </View>
        
      </View>
    
      <View style={styles.containerFooter}>
        <Text style={styles.footerText}> Recomendadas</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    backgroundColor: Color.Background,
  },
  containerHeader: {
    // Se elimina 'flex' para que el contenido se ajuste dinámicamente en el ScrollView
    backgroundColor: Color.Background , 
    paddingLeft: 16 , 
    paddingRight: 16 , 
  },
  subcontenedorHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10 , 
  },
  containerPromociones: {
    // Se elimina 'flex' y se establece una altura fija
    height: 200,
    margin: 16,
  },
  containerMPopular: {
    // Se elimina 'flex'
    margin: 16 
  },
  containerCategories: {
    margin: 16 , 
    
  },
  containerFooter: {
    // Se elimina 'flex' y el fondo negro para un look más limpio
    padding: 20,
  },
  buscador:{
    marginTop: 10 , 
  },
  locationText: {
    fontWeight: 'bold',
    fontSize: 14,
  },
  promotionalImage:{
    width: "100%" , height:"100%" , 
    borderRadius : 10 , 
  } , 
  seeMoreBotton:{ 
    color: Color.Primary
  } , 
  contenedorFlatListItem:{
    backgroundColor: Color.Surface.trim(),
    flexDirection : "column" ,
    margin: 10 ,
    width: 270, 
    height: 260, 
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Color.Bordersoft,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  } , 
  ImageFlatListItem: {
    width : "100%", 
    height: 140 ,
    borderTopLeftRadius:16 , 
    borderTopRightRadius:16 , 
  },
  CommerceTittle:{
    fontFamily: ["Poppins_400Regular"],
    fontSize: 20 , 
    fontWeight: "bold"
  } , 
  commerceSubtitle: {
    fontSize: 12,
    marginLeft: 10 , 
    opacity: 0.5
  } , 

  specialRewars: { 
     fontSize: 16,
     color: Color.Primary , 
     fontWeight: "bold" , 
     marginTop: 10
  } , 
  sectionTittle: {
    fontSize: 18 , 
    fontWeight: "bold" , 
    color: Color.DarkText
  } , 
  contenedorFlatListCategories: {
  
  }

  
});
