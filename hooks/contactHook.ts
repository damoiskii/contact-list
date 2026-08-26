import { fetchContacts } from "@/utils/api";
import { useEffect, useState } from "react";

const allContacts: Contact[] = [];

const updateContacts = (newContacts: Contact[]) => {
  allContacts.length = 0; // Clear the existing contacts
  allContacts.push(...newContacts); // Add the new contacts
};

const getRandomBoolean = () => {
  return Math.random() < 0.5; // 50% chance of returning true or false
};

const useContactHook = (userId: string | null = null) => {
  const [contacts, setContacts] = useState<Contact[]>(allContacts);
  const [isFetchingContacts, setIsFetchingContacts] = useState(true);
  const [isFetchingUser, setIsFetchingUser] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [user, setUser] = useState<Contact | null>(null);

  const loadContacts = async () => {
    try {
      const response = await fetchContacts();
      const data = await response.json();

      const formattedContacts: Contact[] = data.results.map((user: any) => ({
        id: user.login.uuid,
        name: `${user.name.first} ${user.name.last}`,
        phone: user.phone,
        avatar: user.picture.large,
        cell: user.cell,
        email: user.email,
        favourite: getRandomBoolean(),
      }));

      setContacts(formattedContacts);

      // Update the global contacts store with the new contacts
      updateContacts(formattedContacts);
    } catch (err: any) {
      setError(err.message || "An error occurred");
    } finally {
      setIsFetchingContacts(false);
    }
  };

  useEffect(() => {
    if(contacts.length === 0 && allContacts.length === 0) {
      loadContacts();
    }
  }, [contacts.length]);

  if(userId && !user) {
    const foundUser = allContacts.find((contact) => contact.id === userId);
    setUser(foundUser || null);
    setIsFetchingUser(false);
  }

  const favourites = contacts.filter((contact) => contact.favourite);

  const getUserById = async (id: string): Promise<Contact | null> => {
    const contact = allContacts.find((contact) => contact.id === id) || null;
    setIsFetchingUser(false);

    return contact;
  };

  return {
    contacts,
    favourites,
    isFetchingContacts,
    isFetchingUser,
    error,
    user,
    setUser, // Expose setUser to allow updating the user state
    getUserById,
  };
};

export default useContactHook;
