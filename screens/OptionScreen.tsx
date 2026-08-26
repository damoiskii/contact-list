import DetailListItem from "@/components/DetailListItem";
import { FontAwesome5 } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, View, TouchableOpacity } from "react-native";

const OptionScreen = () => {
  const router = useRouter();

  const goBack = () => {
    try{
      router.back();
    }
    catch(error){
      console.error("Error navigating back:", error);
      router.push("/");
    }
  };

  const handleOptionPress = (option: string) => {
    switch (option) {
      case "Update Profile":
        // router.push("/update-profile");
        console.log("Navigating to Update Profile...");
        router.push("/");
        break;
      case "Change Language":
        // router.push("/change-language");
        console.log("Navigating to Change Language...");
        break;
      case "Sign Out":
        // Implement sign-out logic here
        console.log("Signing out...");
        break;
      default:
        console.log("Unknown option selected");
    } 
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={goBack} style={{ padding: 10, margin: 10, borderRadius: 5 }}>
        <FontAwesome5 name="times" size={15} color="black" />
      </TouchableOpacity>
      <DetailListItem title='Update Profile' onPress={() => handleOptionPress('Update Profile')} />
      <DetailListItem title='Change Language' onPress={() => handleOptionPress('Change Language')} />
      <DetailListItem title='Sign Out' onPress={() => handleOptionPress('Sign Out')} />
    </View>
  );
};

export default OptionScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
});
