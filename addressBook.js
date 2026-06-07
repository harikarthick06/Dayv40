class Contact {
    constructor(firstName, lastName, address, city, state, zip, phoneNumber, email) {
        this.firstName = this.validateName(firstName, "First Name");
        this.lastName = this.validateName(lastName, "Last Name");
        this.address = this.validateAddress(address, "Address");
        this.city = this.validateAddress(city, "City");
        this.state = this.validateAddress(state, "State");
        this.zip = this.validateZip(zip);
        this.phoneNumber = this.validatePhoneNumber(phoneNumber);
        this.email = this.validateEmail(email);
    }

    validateName(name, fieldName) {
        let nameRegex = /^[A-Z][a-zA-Z]{2,}$/;

        if (!nameRegex.test(name)) {
            throw new Error(`${fieldName} should start with capital letter and have minimum 3 characters`);
        }

        return name;
    }

    validateAddress(value, fieldName) {
        let addressRegex = /^[a-zA-Z0-9\s]{4,}$/;

        if (!addressRegex.test(value)) {
            throw new Error(`${fieldName} should have minimum 4 characters`);
        }

        return value;
    }

    validateZip(zip) {
        let zipRegex = /^[0-9]{6}$/;

        if (!zipRegex.test(zip)) {
            throw new Error("Zip code should be exactly 6 digits");
        }

        return zip;
    }

    validatePhoneNumber(phoneNumber) {
        let phoneRegex = /^[0-9]{10}$/;

        if (!phoneRegex.test(phoneNumber)) {
            throw new Error("Phone number should be exactly 10 digits");
        }

        return phoneNumber;
    }

    validateEmail(email) {
        let emailRegex = /^[a-zA-Z0-9]+([._+-]?[a-zA-Z0-9]+)*@[a-zA-Z0-9]+\.[a-zA-Z]{2,4}$/;

        if (!emailRegex.test(email)) {
            throw new Error("Invalid Email Format");
        }

        return email;
    }

    toString() {
        return `Name: ${this.firstName} ${this.lastName}, Address: ${this.address}, City: ${this.city}, State: ${this.state}, Zip: ${this.zip}, Phone: ${this.phoneNumber}, Email: ${this.email}`;
    }
}

class AddressBook {
    constructor() {
        this.contacts = [];
    }

    addContact(contact) {
        let duplicateCount = this.contacts
            .filter(existingContact =>
                existingContact.firstName === contact.firstName &&
                existingContact.lastName === contact.lastName
            )
            .reduce(count => count + 1, 0);

        if (duplicateCount > 0) {
            throw new Error("Duplicate contact found. Contact already exists.");
        }

        this.contacts.push(contact);
        console.log("Contact added successfully");
    }

    displayContacts() {
        this.contacts.forEach(contact => {
            console.log(contact.toString());
        });
    }

    editContact(firstName, newDetails) {
        let contact = this.contacts.find(contact => contact.firstName === firstName);

        if (!contact) {
            console.log("Contact not found");
            return;
        }

        contact.address = newDetails.address || contact.address;
        contact.city = newDetails.city || contact.city;
        contact.state = newDetails.state || contact.state;
        contact.zip = newDetails.zip || contact.zip;
        contact.phoneNumber = newDetails.phoneNumber || contact.phoneNumber;
        contact.email = newDetails.email || contact.email;

        console.log("Contact updated successfully");
    }

    deleteContact(firstName) {
        let initialLength = this.contacts.length;

        this.contacts = this.contacts.filter(contact => contact.firstName !== firstName);

        if (this.contacts.length < initialLength) {
            console.log("Contact deleted successfully");
        } else {
            console.log("Contact not found");
        }
    }

    getContactCount() {
        return this.contacts.reduce(count => count + 1, 0);
    }

    searchByCityOrState(city, state) {
        return this.contacts.filter(contact =>
            contact.city === city || contact.state === state
        );
    }

    viewByCity(city) {
        return this.contacts.filter(contact => contact.city === city);
    }

    viewByState(state) {
        return this.contacts.filter(contact => contact.state === state);
    }

    countByCity(city) {
        return this.contacts
            .filter(contact => contact.city === city)
            .reduce(count => count + 1, 0);
    }

    countByState(state) {
        return this.contacts
            .filter(contact => contact.state === state)
            .reduce(count => count + 1, 0);
    }

    sortByName() {
        return this.contacts.sort((contact1, contact2) =>
            contact1.firstName.localeCompare(contact2.firstName)
        );
    }

    sortByCity() {
        return this.contacts.sort((contact1, contact2) =>
            contact1.city.localeCompare(contact2.city)
        );
    }

    sortByState() {
        return this.contacts.sort((contact1, contact2) =>
            contact1.state.localeCompare(contact2.state)
        );
    }

    sortByZip() {
        return this.contacts.sort((contact1, contact2) =>
            contact1.zip.localeCompare(contact2.zip)
        );
    }
}

let addressBook = new AddressBook();

try {
    let contact1 = new Contact(
        "Hari",
        "Karthick",
        "Noida Sector 126",
        "Noida",
        "UttarPradesh",
        "201301",
        "9876543210",
        "hari@gmail.com"
    );

    let contact2 = new Contact(
        "Arun",
        "Kumar",
        "Anna Nagar",
        "Chennai",
        "TamilNadu",
        "600001",
        "9123456789",
        "arun@gmail.com"
    );

    let contact3 = new Contact(
        "Vijay",
        "Raj",
        "Whitefield",
        "Bangalore",
        "Karnataka",
        "560066",
        "9012345678",
        "vijay@gmail.com"
    );

    addressBook.addContact(contact1);
    addressBook.addContact(contact2);
    addressBook.addContact(contact3);

    console.log("\nAll Contacts:");
    addressBook.displayContacts();

    console.log("\nEdit Contact:");
    addressBook.editContact("Hari", {
        city: "Delhi",
        state: "DelhiState",
        phoneNumber: "9999999999"
    });

    console.log("\nAfter Editing:");
    addressBook.displayContacts();

    console.log("\nTotal Contacts:");
    console.log(addressBook.getContactCount());

    console.log("\nSearch by City or State:");
    addressBook.searchByCityOrState("Chennai", "Karnataka")
        .forEach(contact => console.log(contact.toString()));

    console.log("\nView by City:");
    addressBook.viewByCity("Chennai")
        .forEach(contact => console.log(contact.toString()));

    console.log("\nView by State:");
    addressBook.viewByState("Karnataka")
        .forEach(contact => console.log(contact.toString()));

    console.log("\nCount by City Chennai:");
    console.log(addressBook.countByCity("Chennai"));

    console.log("\nCount by State Karnataka:");
    console.log(addressBook.countByState("Karnataka"));

    console.log("\nSorted by Name:");
    addressBook.sortByName()
        .forEach(contact => console.log(contact.toString()));

    console.log("\nSorted by City:");
    addressBook.sortByCity()
        .forEach(contact => console.log(contact.toString()));

    console.log("\nSorted by State:");
    addressBook.sortByState()
        .forEach(contact => console.log(contact.toString()));

    console.log("\nSorted by Zip:");
    addressBook.sortByZip()
        .forEach(contact => console.log(contact.toString()));

    console.log("\nDelete Contact:");
    addressBook.deleteContact("Arun");

    console.log("\nAfter Deleting:");
    addressBook.displayContacts();

} catch (error) {
    console.log(error.message);
}
