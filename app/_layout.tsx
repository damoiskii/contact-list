import { Stack } from "expo-router";
import React from "react";
import colors from "../utils/colors";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: true,
      }}
    >
      <Stack.Screen name='index' options={{ title: "Contacts" }} />
      <Stack.Screen
        name='profile'
        options={{
          title: "Profile",
          animation: "fade_from_bottom", // fade
          headerTransparent: true,
          headerBlurEffect: "dark",
          // headerBackground: () => (
          //   <LinearGradient
          //     colors={["#c17388", "#90306f"]}
          //     style={{ flex: 1 }}
          //     start={{ x: 0, y: 0 }}
          //     end={{ x: 1, y: 0 }}
          //   />
          // ),
          headerStyle: { backgroundColor: colors.blue },
          headerTintColor: colors.white,
          headerTitleStyle: { fontWeight: "bold" },
        }}
      />
    </Stack>
  );
}
