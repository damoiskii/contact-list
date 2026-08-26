import { Stack } from "expo-router";
import React from "react";
import colors from "../utils/colors";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: "fade_from_bottom",
      }}
    >
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      {/* <Stack.Screen
        name='profile'
        options={{
          title: "Profile",
          animation: "fade_from_bottom", // fade
          headerStyle: { backgroundColor: colors.blue },
          headerTintColor: colors.white,
          headerTitleStyle: { fontWeight: "bold" },
        }}
      /> */}

      <Stack.Screen
        name='options'
        options={{
          title: "Options",
          animation: "fade_from_bottom", // fade
          headerStyle: { backgroundColor: colors.blue },
          headerTintColor: colors.white,
          headerTitleStyle: { fontWeight: "bold" },
          presentation: "modal",
        }}
      />
    </Stack>
  );
}
