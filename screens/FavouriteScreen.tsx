import React, { useEffect, useState } from "react";
import {
    ActivityIndicator,
    FlatList,
    StyleSheet,
    Text,
    View,
} from "react-native";
import ContactThumbnail from "../components/ContactThumbnail";
import { fetchContacts } from "../utils/api";
import { useRouter } from "expo-router";

const FavouriteScreen = () => {
  const router = useRouter();
  const [favourites, setFavourites] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadContacts = async () => {
      try {
        const response = await fetchContacts();
        const data = await response.json();

        // console.log("Fetched contacts:", data.results[0]); // Log the first contact for debugging

        const formattedContacts: Contact[] = data.results.map((user: any) => ({
          name: `${user.name.first} ${user.name.last}`,
          phone: user.phone,
          avatar: user.picture.large,
          cell: user.cell,
          email: user.email,
          favourite: true,
        }));

        setFavourites(formattedContacts);
      } catch (err: any) {
        setError(err.message || "An error occurred");
      } finally {
        setLoading(false);
      }
    };

    loadContacts();
  }, []);

  const handleContactPress = (contact: Contact) => {
      router.push({
        pathname: "/profile",
        params: {
          name: contact.name,
          phone: contact.phone,
          avatar: contact.avatar,
          cell: contact.cell,
          email: contact.email,
        },
      });
  };

  const renderItem = ({ item }: { item: Contact }) => (
    <ContactThumbnail
      name={item.name}
      phone={item.phone}
      avatar={item.avatar}
      onPress={() => handleContactPress(item)}
    />
  );

  // const sortedContacts = favourites.length > 0 ? favourites.sort((a, b) => a.name?.localeCompare(b.name)) : [];
  const sortedContacts = [...favourites].sort((a, b) =>
    a.name.localeCompare(b.name),
  );

  const keyExtractor = (item: Contact, index: number) => index.toString();

  return (
    <View style={styles.container}>
      {loading && <ActivityIndicator size='large' color='#0000ff' />}
      {error && <Text style={{ color: "red" }}>{error}</Text>}
      {!loading && !error && (
        <FlatList
          numColumns={3}
          contentContainerStyle={styles.list}
          data={sortedContacts}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
        />
      )}
    </View>
  );
};

export default FavouriteScreen;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "white",
    justifyContent: "center",
    flex: 1,
  },
  list: {
    justifyContent: "center",
  },
});
