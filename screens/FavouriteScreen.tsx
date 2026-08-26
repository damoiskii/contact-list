import {
    ActivityIndicator,
    FlatList,
    StyleSheet,
    Text,
    View,
} from "react-native";
import ContactThumbnail from "../components/ContactThumbnail";
import { useRouter } from "expo-router";
import useContactHook from "@/hooks/contactHook";

const FavouriteScreen = () => {
  const router = useRouter();
  const { favourites, isFetchingContacts, error } = useContactHook();

  const handleContactPress = (contact: Contact) => {
      router.push({
        pathname: "/profile",
        params: {
          // name: contact.name,
          // phone: contact.phone,
          // avatar: contact.avatar,
          // cell: contact.cell,
          // email: contact.email,
          id: contact.id,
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
      {isFetchingContacts && <ActivityIndicator size='large' color='#0000ff' />}
      {error && <Text style={{ color: "red" }}>{error}</Text>}
      {!isFetchingContacts && !error && (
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
