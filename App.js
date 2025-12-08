import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Home from './components/Home';
import Header from './components/Header';
import WalDetails from './components/WalDetails';
import Search from './components/Search';

const Stack = createNativeStackNavigator();

export default function App() {
  return(
    <NavigationContainer>
      <Stack.Navigator screenOptions={{
        header:()=><Header/>
      }}>
        <Stack.Screen name='My Wallpaper' component={Home} />
        <Stack.Screen name='WalDetails' component={WalDetails}/>
        <Stack.Screen name='Search' component={Search}/>
      </Stack.Navigator>
    </NavigationContainer>
  )
};




