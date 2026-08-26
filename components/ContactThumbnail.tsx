import { MaterialIcons } from "@expo/vector-icons";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import colors from "../utils/colors";

const ContactThumbnail = ({
  name,
  phone,
  avatar,
  favourite,
}: ContactThumbnailProps) => {
  // Dynamically scale avatar container and image sizes

  const size = 80; // Default size, can be adjusted or made dynamic
  const avatarStyle = {
    width: size,
    height: size,
    borderRadius: size / 2,
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        // onPress={onPress}
        // disabled={!onPress}
        style={[styles.avatarContainer, avatarStyle]}
      >
        {avatar ? (
          <Image source={{ uri: avatar }} style={avatarStyle} />
        ) : (
          <Text
            style={[styles.avatarPlaceholderText, { fontSize: size * 0.4 }]}
          >
            {name ? name.charAt(0).toUpperCase() : "?"}
          </Text>
        )}
      </TouchableOpacity>

      {/* Optional Details Section */}
      {/* {showDetails && (
        <View style={styles.detailsContainer}>
          {name && <Text style={styles.nameText} numberOfLines={1}>{name}</Text>}
          {phone && <Text style={styles.phoneText} numberOfLines={1}>{phone}</Text>}
        </View>
      )} */}

      {!favourite && (
        <View style={styles.detailsContainer}>
          {name && (
            <Text style={styles.nameText} numberOfLines={1}>
              {name}
            </Text>
          )}
          {phone && (
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <MaterialIcons
                name='phone'
                size={16}
                color={colors.white}
                style={{ marginRight: 4 }}
              />
              <Text style={styles.phoneText} numberOfLines={1}>
                {phone}
              </Text>
            </View>
          )}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 10,
    // backgroundColor: "#cc1414",
  },
  avatarContainer: {
    backgroundColor: "#2bbdf7",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3, // Shadow for Android
  },
  avatarPlaceholderText: {
    color: "#ffffff",
    fontWeight: "bold",
  },
  detailsContainer: {
    alignItems: "center",
    marginTop: 10,
    // maxWidth: 120, // Prevents text stretching on compact lists
  },
  nameText: {
    fontSize: 18,
    fontWeight: "bold",
    color: colors.white,
    textAlign: "center",
    marginBottom: 2,
  },
  phoneText: {
    fontSize: 15,
    color: colors.white,
    textAlign: "center",
    fontWeight: "bold",
  },
});

export default ContactThumbnail;
