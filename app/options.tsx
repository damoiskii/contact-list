import React from "react";

import OptionScreen from "@/screens/OptionScreen";
import { View } from "react-native";
import Constants from "expo-constants";

const options = () => {
  return (
    <View style={{ flex: 1, paddingTop: Constants.statusBarHeight }}>
      <OptionScreen />
    </View>
  );
};

export default options;
