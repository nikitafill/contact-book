const ContactDetails = ({
    contact,
    onEdit,
    onDelete
}) => {

    if (!contact) {
        return <p>No contacts</p>;
    }

    return (
        <div>

            <h1>{contact.name}</h1>

            <div style={styles.infoBlock}>
                <strong>Phone number:</strong>
                <p>{contact.phoneNumber}</p>
            </div>

            <div style={styles.infoBlock}>
                <strong>Job title:</strong>
                <p>{contact.jobTitle}</p>
            </div>

            <div style={styles.infoBlock}>
                <strong>Birth date:</strong>
                <p>
                    {
                        new Date(contact.birthDate)
                            .toLocaleDateString()
                    }
                </p>
            </div>

            <div style={styles.buttons}>

                <button
                    style={styles.editButton}
                    onClick={onEdit}
                >
                    Edit
                </button>

                <button
                    style={styles.deleteButton}
                    onClick={onDelete}
                >
                    Delete
                </button>

            </div>

        </div>
    );
};

const styles = {

    infoBlock: {
        marginBottom: "20px"
    },

    buttons: {
        display: "flex",
        gap: "10px",
        marginTop: "30px"
    },

    editButton: {
        padding: "10px 20px",
        border: "none",
        borderRadius: "8px",
        backgroundColor: "#2196F3",
        color: "white",
        cursor: "pointer"
    },

    deleteButton: {
        padding: "10px 20px",
        border: "none",
        borderRadius: "8px",
        backgroundColor: "#f44336",
        color: "white",
        cursor: "pointer"
    }
};

export default ContactDetails;