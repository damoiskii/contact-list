import { FontAwesome5 } from "@expo/vector-icons";
import { Stack, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
    ActivityIndicator,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import ContactThumbnail from "../components/ContactThumbnail";
import { fetchUserContact } from "../utils/api";
import colors from "../utils/colors";

const UserScreen = () => {
  const [userContact, setUserContact] = useState<Contact | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const router = useRouter();

  const gotoOptions = () => {
    router.push("/options");
  };

  useEffect(() => {
    const loadUserContact = async () => {
      try {
        const response = await fetchUserContact();
        const data = await response.json();

        console.log("Fetched user contact:", data.results[0]); // Log the first contact for debugging

        const formattedContact: Contact = {
          name: `${data.results[0].name.first} ${data.results[0].name.last}`,
          phone: data.results[0].phone,
          avatar: data.results[0].picture.large,
          cell: data.results[0].cell,
          email: data.results[0].email,
          favourite: false,
        };

        console.log("\n\nFormatted user contact:", formattedContact); // Log the formatted contact for debugging

        setUserContact(formattedContact);
      } catch (err: any) {
        setError(err.message || "An error occurred");
      } finally {
        setLoading(false);
      }
    };

    loadUserContact();
  }, []);

  return (
    <>
      <Stack.Screen
        options={{
          title: "Me",
          headerStyle: { backgroundColor: colors.blue },
          headerTintColor: colors.white,
          headerTitleStyle: { fontWeight: "bold" },
          headerShown: true,
          // set icon to far right
          headerRight: () => (
            <View style={{ marginRight: 10 }}>
              <TouchableOpacity
                onPress={gotoOptions}
                style={{ padding: 10, margin: 10, borderRadius: 5 }}
              >
                <FontAwesome5
                  name='ellipsis-v'
                  size={20}
                  color={colors.white}
                />
              </TouchableOpacity>
              {/* <Text style={{ color: colors.white, fontWeight: "bold" }}>Edit</Text> */}
            </View>
          ),
        }}
      />

      <View style={styles.container}>
        {loading && <ActivityIndicator size='large' />}
        {error && <Text>Error...</Text>}
        {!loading && !error && userContact && (
          <ContactThumbnail
            avatar={userContact?.avatar}
            name={userContact.name}
            phone={userContact.phone}
            favourite={userContact.favourite}
          />
        )}
      </View>
    </>
  );
};

export default UserScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.blue,
  },
});
