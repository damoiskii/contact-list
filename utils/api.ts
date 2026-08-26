const fetchContacts = async (amount: number = 50) => {
    // pulling data from a mock API endpoint from randomuser.me
    return await fetch(`https://randomuser.me/api/?results=${amount}`);
};

const fetchRandomContact = async () => {
    // pulling data from a mock API endpoint from randomuser.me
    return await fetch('https://randomuser.me/api/?nat=us,dk,fr,gb');
};

const fetchUserContact = async (userId?: string) => {
    // pulling data from a mock API endpoint from randomuser.me
    if (!userId) {
    return await fetch(`https://randomuser.me/api/?uuid=${userId}`);
    }

    return await fetch(`https://randomuser.me/api/?nat=us,dk,fr,gb`);
};

export { fetchContacts, fetchRandomContact, fetchUserContact };