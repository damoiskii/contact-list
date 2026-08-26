import Constants from "expo-constants";
import React from "react";
import { View } from "react-native";
import FavouriteScreen from "../../screens/FavouriteScreen";
// import { Tabs } from "expo-router";

const favourites = () => {
  return (
    <>
      {/* <Tabs.Screen
        options={{
          tabBarIconStyle: {
            marginTop: 5,
            backgroundColor: "#68d0fa1f",
            borderRadius: 20,
            justifyContent: "center",
            alignItems: "center",
            width: 50,
            height: 30,
          },
        }}
      /> */}

      <View style={{ flex: 1, paddingTop: Constants.statusBarHeight }}>
        <FavouriteScreen />
      </View>
    </>
  );
};

export default favourites;
