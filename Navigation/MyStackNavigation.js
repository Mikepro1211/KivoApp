import { createStackNavigator } from "@react-navigation/stack";
import { NavigationContainer } from "@react-navigation/native";
const Stack = createStackNavigator();
import LoginScreen from "../Screen/LoginScreen";
import RegisterScreen from "../Screen/RegisterScreen";
import MyTabNavigation  from "../Navigation/BottonTabNavigationHome"
import { Color } from "../constants/Color";

 
export default function MyStackNavigation(){
   return(
     <NavigationContainer>
        <Stack.Navigator initialRouteName="Login" >
           <Stack.Screen name="Login" component={LoginScreen} options={{headerShown: false}} />
           <Stack.Screen name ="Register" component={RegisterScreen} options={ {  headerTitle: " " , headerStyle: {backgroundColor : "#F9FAFB"}}}/>
           <Stack.Screen name = "Landing"  component={MyTabNavigation} option= {{headerShown : false }}  /> 
        </Stack.Navigator>
     </NavigationContainer>
   )
}  