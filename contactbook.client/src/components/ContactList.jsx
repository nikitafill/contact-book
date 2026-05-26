import ContactCard from "./ContactCard";

const ContactList = ({
    contacts,
    selectedContact,
    onSelect
}) => {

    if (contacts.length === 0) {
        return <p>No contacts</p>;
    }

    return (
        <div>
            {
                contacts.map(contact => (
                    <ContactCard
                        key={contact.id}
                        contact={contact}
                        isSelected={selectedContact?.id === contact.id}
                        onClick={() => onSelect(contact)}
                    />
                ))
            }
        </div>
    );
};

export default ContactList;
