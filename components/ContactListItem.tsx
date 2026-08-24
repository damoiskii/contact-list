import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const ContactListItem = ({
  name,
  phone,
  avatar,
  onPress,
}: ContactListItemProps) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      {/* Avatar Placeholder or Image */}
      <View style={styles.avatarContainer}>
        {avatar ? (
          <Image source={{ uri: avatar }} style={styles.avatar} />
        ) : (
          <Text style={styles.avatarPlaceholderText}>
            {name ? name.charAt(0).toUpperCase() : "?"}
          </Text>
        )}
      </View>

      {/* Contact Details */}
      <View style={styles.detailsContainer}>
        <Text style={styles.nameText} numberOfLines={1}>
          {name || "Unknown Contact"}
        </Text>
        <Text style={styles.phoneText} numberOfLines={1}>
          {phone || "No phone number"}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    padding: 12,
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
    backgroundColor: "#ffffff",
  },
  avatarContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#007aff",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  avatarPlaceholderText: {
    color: "#ffffff",
    fontSize: 20,
    fontWeight: "bold",
  },
  detailsContainer: {
    flex: 1,
    justifyContent: "center",
  },
  nameText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333333",
    marginBottom: 4,
  },
  phoneText: {
    fontSize: 14,
    color: "#6e7cfc",
  },
});

export default ContactListItem;
