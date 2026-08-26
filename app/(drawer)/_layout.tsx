import { FontAwesome5 } from "@expo/vector-icons";
import { Drawer } from "expo-router/drawer";
import React from "react";
import colors from "../../utils/colors";
// import { BlurView } from 'expo-blur';

const getDrawerIcon = (name: string, color: string) => {
  return <FontAwesome5 size={20} name={name} color={color} />;
};

export default function DrawerLayout() {

  return (
    <Drawer
      screenOptions={{
        // headerShown: false,
      }}
    >
      <Drawer.Screen
        name='index'
        options={{
          title: "Contacts",
          drawerIcon: ({ color }) => getDrawerIcon("address-book", color),
        }}
      />
      <Drawer.Screen
        name='favourites'
        options={{
          title: "Favourites",
          drawerIcon: ({ color }) => getDrawerIcon("star", color),
        }}
      />
      <Drawer.Screen
        name='user'
        options={{
          title: "Me",
          drawerIcon: ({ color }) => getDrawerIcon("user", color),
        }}
      />
    </Drawer>
  );
}