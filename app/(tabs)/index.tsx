import ContactListScreen from "@/screens/ContactListScreen";
import React from "react";
import { View } from "react-native";
import Constants from "expo-constants";


export default function Index() {
  return (
    <View style={{ flex: 1, paddingTop: Constants.statusBarHeight }}>
      <ContactListScreen />
    </View>
  );
}
