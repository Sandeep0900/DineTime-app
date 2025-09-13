import { Stack } from "expo-router";
import {Text } from 'react-native'
import "../global.css"
import { HeaderShownContext } from "@react-navigation/elements";

export default function RootLayout() {
  return <Stack screenOptions={{headerShown: false}}>
    <Stack.Screen name="index" />
    <Stack.Screen name= "(tabs)"/>
  </Stack>;
}
