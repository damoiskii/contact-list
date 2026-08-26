import { FontAwesome5 } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import React from "react";
import colors from "../../utils/colors";
// import { BlurView } from 'expo-blur';

const getTabBarIcon = (name: string, color: string) => {
  return <FontAwesome5 size={20} name={name} color={color} />;
};

export default function TabLayout() {

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.blue,
        // tabBarInactiveTintColor: colors.gray,
        tabBarPosition: "bottom",
        animation: "fade",

        // Label
        tabBarShowLabel: false,
        tabBarLabelPosition: "beside-icon", // beside-icon
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "bold",
        },

        // Badge
        // tabBarBadge: 3, // Example badge count
        // tabBarBadgeStyle: {
        //   backgroundColor: colors.red,
        //   color: colors.white,
        //   fontSize: 10,
        //   fontWeight: "bold",
        // },

        // Icon Style
        // tabBarIconStyle: {
        //   marginTop: 5,
        // //   backgroundColor: "#68d0fa1f",
        //   borderRadius: 20,
        //   justifyContent: "center",
        //   alignItems: "center",
        //   width: 50,
        //   height: 30,
        // },

        // tabBarActiveBackgroundColor: "#68d0fa1f",
        // tabBarInactiveBackgroundColor: "#68d0fa1f",

        // tabBarStyle: {
        //   backgroundColor: colors.darkBlue,
        //   height: 60,
        // },

        // tabBarBackground: () => {
        //   return (
        //     <View style={{ backgroundColor: colors.darkBlue, height: 60 }} />
        //     // <BlurView
        //     //   tint='light'
        //     //   intensity={100}
        //     //   style={StyleSheet.absoluteFill}
        //     // />
        //   );
        // },
      }}
    >
      <Tabs.Screen
        name='index'
        options={{
          title: "Contacts",
          tabBarIcon: ({ color }) => getTabBarIcon("address-book", color),
        }}
      />
      <Tabs.Screen
        name='favourites'
        options={{
          title: "Favourites",
          tabBarIcon: ({ color }) => getTabBarIcon("star", color),
        }}
      />
      <Tabs.Screen
        name='user'
        options={{
          title: "Me",
          tabBarIcon: ({ color }) => getTabBarIcon("user", color),
        }}
      />

      {/* <Tabs.Screen
        name='options'
        options={{
          title: "Options",
          tabBarIcon: ({ color }) => getTabBarIcon("ellipsis-v", color),
        }}
        listeners={{
          tabPress: (e) => {
            // Prevent default action
            e.preventDefault();
            // Navigate to the options screen
            // You can use router.push or any other navigation method here
            // For example:
            router.push('/options');
          },
        }}
      /> */}
    </Tabs>
  );
}
