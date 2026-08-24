import { Stack, useLocalSearchParams } from "expo-router";
import React from "react";
import { StyleSheet, View } from "react-native";
import ContactThumbnail from "../components/ContactThumbnail";
import DetailListItem from "../components/DetailListItem";
import colors from "../utils/colors";

const ProfileScreen = () => {
  const params = useLocalSearchParams<ProfileScreenProps>();
  const { name, phone, avatar, email, cell } = params;

  const contact: Contact = {
    name: name,
    phone: phone,
    avatar: avatar,
    email: email,
    cell: cell,
  };

  if (!contact) {
    return <View style={styles.container} />;
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: name.split(' ')[0] || "Profile",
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
          <DetailListItem icon='mail' title='Email' subtitle={contact.email} />
          <DetailListItem icon='phone' title='Work' subtitle={contact.phone} />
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
