import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import React from 'react';
import Home from '../Screens/Home';
import Profile from '../Screens/Profile';
import Search from '../Screens/Search';
import Shorts from '../Screens/Shorts';
import Messages from '../Screens/Messages'
import Svg, { Circle, G, Path, Pattern, Rect } from 'react-native-svg';
import { View, Image } from 'react-native';

const Tab = createBottomTabNavigator();

const BottomNavigation = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: '#171c1d',
          borderTopWidth: 0,
          height: 85,
          paddingTop: 5,
          elevation: 0,
        },
      }}>

      {/* HOME TAB */}
      <Tab.Screen
        name="Home"
        component={Home}
        options={{
          tabBarIcon: ({ focused }) => (
            <Svg width={24} height={24} viewBox="0 0 24 24">
              <Path
                d="M12 3L4 9v11a1 1 0 001 1h5v-6h4v6h5a1 1 0 001-1V9l-8-6z"
                stroke={focused ? "white" : '#cac9c9'}
                strokeWidth="2"
                fill={focused ? 'white' : 'none'}
              />
            </Svg>
          ),
        }}
      />

      <Tab.Screen
        name="Shorts"
        component={Shorts}
        options={{
          tabBarIcon: ({ focused }) => (
            <Svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <Path d="M15.24 14.3268C15.5867 14.5334 15.5867 15.0499 15.24 15.2565L9.78 18.5106C9.43333 18.7172 9 18.459 9 18.0457L9 11.5376C9 11.1244 9.43333 10.8661 9.78 11.0727L15.24 14.3268Z" fill={focused ? 'white' : '#cac9c9'} /><Path d="M6 2L10 8" stroke={focused ? "white" : '#cac9c9'}
                strokeWidth="1.8" />
              <Path d="M13 2L17 8"
                stroke={focused ? "white" : '#cac9c9'}
                strokeWidth="1.8" />
              <Rect x="1.9" y="1.9" width="20.2" height="20.2" rx="5.1" stroke={focused ? "white" : '#cac9c9'}
                strokeWidth="1.8" />
              <Path d="M2 8H22"
                stroke={focused ? "white" : '#cac9c9'}
                strokeWidth="1.8" />
            </Svg>


          ),
        }}
      />



      <Tab.Screen
        name="Messages"
        component={Messages}
        options={{
          tabBarIcon: ({ focused }) => (
            <View
              style={{
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <View>
                <Svg width="23" height="20" viewBox="0 0 23 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <Path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M22.6226 1.12889L11.9374 19.3824C11.601 19.9571 10.7383 19.841 10.5658 19.1978L7.81543 8.94223L7.79276 8.91018C7.77233 8.87479 7.75511 8.83844 7.74101 8.80145L0.221173 1.28033C-0.2513 0.807856 0.083325 0 0.751504 0H21.9754C22.5547 0 22.9153 0.628904 22.6226 1.12889ZM19.9224 2.77211L9.35082 8.87561L11.5496 17.0758L19.9224 2.77211ZM2.56216 1.5L19.1274 1.49907L8.62507 7.56257L2.56216 1.5Z"
                    fill={focused ? 'white' : '#cac9c9'}
                  />
                </Svg>


              </View>
              <View style={{ position: 'absolute', right: -8, top: 10 }}>
                <Svg width="20" height="8" viewBox="0 0 4 6" fill="black">
                  <Circle cx="2" cy="3" r="2" fill="#FE0135" />
                </Svg>
              </View>
            </View>
          ),
        }} />


      <Tab.Screen
        name="Search"
        component={Search}
        options={{
          tabBarIcon: ({ focused }) => (
            <Svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <Circle
                cx="10" cy="10" r="8.1"
                stroke={focused ? "white" : '#cac9c9'}
                strokeWidth={focused ? "2.5" : "1.8"}
              />
              <Path
                d="M22 22L16 16"
                stroke={focused ? "white" : '#cac9c9'}
                strokeWidth={focused ? "2.5" : "1.8"}
                strokeLinecap="round"
              />
            </Svg>
          ),
        }}
      />

      <Tab.Screen
        name="Profile"
        component={Profile}
        options={{
          tabBarIcon: ({ focused }) => (
            <View
              style={{
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <View
                style={{
                  borderWidth: focused ? 1.5 : 0,
                  borderColor: 'white',
                  borderRadius: 50,
                  padding: 2,
                }}>
                <Image
                  source={require('../assets/my.jpg')}
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: 12,
                  }}
                />
              </View>
              <View style={{ position: 'absolute', right: -10, top: 16 }}>
                <Svg width="28" height="10" viewBox="0 0 4 6" fill="none">
                  <Circle
                    cx="2"
                    cy="3"
                    r="2.5"
                    fill="#FE0135"
                    stroke='#111e22'
                    strokeWidth="1.3"
                  />
                </Svg>
              </View>
            </View>
          ),
        }}
      />


    </Tab.Navigator>
  );
};

export default BottomNavigation;


