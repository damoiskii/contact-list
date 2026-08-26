import useContactHook from "@/hooks/contactHook";
import { Stack, useLocalSearchParams } from "expo-router";
import React, { useEffect } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import ContactThumbnail from "../components/ContactThumbnail";
import DetailListItem from "../components/DetailListItem";
import colors from "../utils/colors";

const ProfileScreen = () => {
  const { id } = useLocalSearchParams<ProfileScreenProps>();
  const { isFetchingUser, error, user: contact } = useContactHook(id);

  const renderDetails = async () => {
    if (!contact) {
      return (
        <View style={[styles.container, { justifyContent: "center", alignItems: "center" }]}>
          <Text style={{ color: "red" }}>Contact not found</Text>
        </View>
      );
    }

    return (
      <>
        <Stack.Screen
          options={{
            title: contact.name.split(" ")[0] || "Profile",
          }}
        />

        <View style={styles.container}>
          <View style={styles.avatarSection}>
            <ContactThumbnail
              name={contact.name}
              phone={contact.phone}
              avatar={contact.avatar}
            />
          </View>
          <View style={styles.detailsSection}>
            <DetailListItem
              icon='mail'
              title='Email'
              subtitle={contact.email}
            />
            <DetailListItem
              icon='phone'
              title='Work'
              subtitle={contact.phone}
            />
            <DetailListItem
              icon='smartphone'
              title='Personal'
              subtitle={contact.cell}
            />
          </View>
        </View>
      </>
    );
  };

  return (
    // Show loading indicator while fetching user data
    <View style={styles.container}>
      {isFetchingUser && <ActivityIndicator size='large' color='#0000ff' />}
      {error && <Text style={{ color: "red" }}>{error}</Text>}
      {!isFetchingUser && !error && renderDetails()}
    </View>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  avatarSection: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.blue + "95", // Light blue background with transparency
  },
  detailsSection: {
    flex: 1,
    backgroundColor: "white",
  },
});
