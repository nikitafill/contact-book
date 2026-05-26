import { useEffect, useState } from "react";

import ContactList from "../components/ContactList";
import ContactDetails from "../components/ContactDetails";

import ContactModal from "../components/ContactModal";
import DeleteModal from "../components/DeleteModal";

import {
    getContacts,
    createContact,
    updateContact,
    deleteContact
} from "../api/contactApi";

const ContactsPage = () => {

    const [contacts, setContacts] = useState([]);
    const [selectedContact, setSelectedContact] = useState(null);

    const [isCreateOpen, setIsCreateOpen] = useState(false);
    const [isEditOpen, setIsEditOpen] = useState(false);
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);

    const loadContacts = async () => {

        try {

            const data = await getContacts();

            setContacts(data);

            if (data.length > 0 && !selectedContact) {
                setSelectedContact(data[0]);
            }

        } catch (error) {

            console.error(error);
        }
    };

    useEffect(() => {
        loadContacts();
    }, []);

    // CREATE

    const handleCreate = async (data) => {

        await createContact(data);

        await loadContacts();
    };

    // EDIT

    const handleEdit = async (data) => {

        await updateContact(selectedContact.id, data);

        await loadContacts();

        setIsEditOpen(false);
    };

    // DELETE

    const handleDelete = async (id) => {

        await deleteContact(id);

        setSelectedContact(null);

        await loadContacts();

        setIsDeleteOpen(false);
    };

    return (

        <div style={styles.container}>

            <div style={styles.sidebar}>

                <button
                    style={styles.addButton}
                    onClick={() => setIsCreateOpen(true)}
                >
                    + Add Contact
                </button>

                <ContactList
                    contacts={contacts}
                    selectedContact={selectedContact}
                    onSelect={setSelectedContact}
                />

            </div>

            <div style={styles.details}>

                <ContactDetails
                    contact={selectedContact}
                    onEdit={() => setIsEditOpen(true)}
                    onDelete={() => setIsDeleteOpen(true)}
                />

            </div>

            {/* CREATE MODAL */}

            <ContactModal
                isOpen={isCreateOpen}
                onClose={() => setIsCreateOpen(false)}
                onSubmit={handleCreate}
                mode="create"
            />

            {/* EDIT MODAL */}

            <ContactModal
                isOpen={isEditOpen}
                onClose={() => setIsEditOpen(false)}
                onSubmit={handleEdit}
                mode="edit"
                contact={selectedContact}
            />

            {/* DELETE MODAL */}

            <DeleteModal
                isOpen={isDeleteOpen}
                onClose={() => setIsDeleteOpen(false)}
                onConfirm={handleDelete}
                contact={selectedContact}
            />

        </div>
    );
};

const styles = {

    container: {
        display: "flex",
        height: "100vh",
        padding: "20px",
        gap: "20px",
        backgroundColor: "#f5f5f5"
    },

    sidebar: {
        width: "350px",
        backgroundColor: "white",
        borderRadius: "10px",
        padding: "15px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
    },

    details: {
        flex: 1,
        backgroundColor: "white",
        borderRadius: "10px",
        padding: "20px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
    },

    addButton: {
        width: "100%",
        padding: "12px",
        marginBottom: "15px",
        border: "none",
        borderRadius: "8px",
        backgroundColor: "#4CAF50",
        color: "white",
        fontSize: "16px",
        cursor: "pointer"
    }
};

export default ContactsPage;

