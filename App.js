
import { StyleSheet, Text, View , Image , Button ,TouchableOpacity  } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LoginScreen from './Screen/LoginScreen';

import { Color } from './constants/Color';
import MyStackNavigation from "./Navigation/MyStackNavigation"

//import { useFonts, Poppins_400Regular, Poppins_700Bold  } from '@expo-google-fonts/poppins';

export default function App() {
 /*
  let [fontsLoaded] = useFonts({
    Poppins_400Regular,
    Poppins_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }
 */ 
  return (
     <SafeAreaView  style={styles.mainContainer}>
       <MyStackNavigation/>
      </SafeAreaView>
    
    
  );
}

const styles = StyleSheet.create({
   mainContainer : {
    flex : 1 ,
    backgroundColor: Color.Background
   }
  
})








  
 


 
