import { View, Text } from 'react-native'
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import MyIssues from '../component/MyIssues';
import Home from '../component/Home';

  const Tab=createBottomTabNavigator()
export default function Navigation() {

  
  return (
   <NavigationContainer>
    <Tab.Navigator>
        <Tab.Screen name="Home" component={Home}/>
        <Tab.Screen name="My Issues" component={MyIssues}/>
    </Tab.Navigator>
   </NavigationContainer>
  )
}