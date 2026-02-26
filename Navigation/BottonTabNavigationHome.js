import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
const Tab = createBottomTabNavigator();
import HomeSub from "../Screen/HomeSub";
import Discover from "../Screen/Discover";

export default function MyTabNavigation(){
    return (
        <Tab.Navigator>
            <Tab.Screen name="Home" component={HomeSub}/>
            <Tab.Screen name="Discover" component={Discover}/>"

        </Tab.Navigator>
    )
}
