import {
    ActivityIndicator,
    FlatList,
    StyleSheet,
    Text,
    View,
} from "react-native";
import ContactListItem from "../components/ContactListItem";
import { useRouter } from "expo-router";
import useContactHook from "@/hooks/contactHook";

const ContactListScreen = () => {
  const router = useRouter();
  const { contacts, isFetchingContacts, error } = useContactHook();

  const handleContactPress = (contact: Contact) => {
    router.push({
      pathname: "/profile",
      params: {
        id: contact.id,
      },
    });
  };

  const renderItem = ({ item }: { item: Contact }) => (
    <ContactListItem
      name={item.name}
      phone={item.phone}
      avatar={item.avatar}
      onPress={() => handleContactPress(item)}
    />
  );

  // const sortedContacts = contacts.length > 0 ? contacts.sort((a, b) => a.name?.localeCompare(b.name)) : [];
  const sortedContacts = [...contacts].sort((a, b) => a.name.localeCompare(b.name),);

  const keyExtractor = (item: Contact, index: number) => index.toString();

  return (
    <View style={styles.container}>
      {isFetchingContacts && <ActivityIndicator size='large' color='#0000ff' />}
      {error && <Text style={{ color: "red" }}>{error}</Text>}
      {!isFetchingContacts && !error && (
        <FlatList
          data={sortedContacts}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
        />
      )}
    </View>
  );
};

export default ContactListScreen;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "white",
    justifyContent: "center",
    flex: 1,
  },
});
