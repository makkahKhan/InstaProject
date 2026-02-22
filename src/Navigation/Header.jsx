import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react'
import Login from '../Screens/Login';
import Home from '../Screens/Home';
import Registeration from '../Screens/Registeration';
import Verification from '../Screens/Verification';
import RegisterPassword from '../Screens/RegisterPassword';
import BottomNavigation from '../Navigation/BottomNavigation'


const Header = () => {
 const Stack = createNativeStackNavigator();
  return (
   <Stack.Navigator screenOptions={{headerShown : false}}>
 <Stack.Screen name="Login" component={Login}  initialRouteName="Login"/>
 <Stack.Screen name="Registeration" component={Registeration} />
 <Stack.Screen name='Home' component={Home}/>
 <Stack.Screen name='Verification' component={Verification} />
  <Stack.Screen name='RegisterPassword' component={RegisterPassword} />
  <Stack.Screen name='mainTab' component={BottomNavigation} />
   </Stack.Navigator>
  )
}

export default Header
